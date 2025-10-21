# Advanced Pokemon Features

This document describes the advanced Pokemon features added to the RN AW Test app, including Evolution Chain visualization and Pokemon Comparison tool.

## Table of Contents

- [Evolution Chain Visualization](#evolution-chain-visualization)
- [Pokemon Comparison Tool](#pokemon-comparison-tool)
- [Usage Examples](#usage-examples)
- [Components](#components)
- [Navigation](#navigation)
- [Technical Details](#technical-details)

## Evolution Chain Visualization

### Overview

The Evolution Chain component provides an interactive visualization of Pokemon evolution paths, allowing users to see how Pokemon evolve and what conditions trigger their evolution.

### Features

- **Visual Evolution Path**: Horizontal scrollable display showing all evolution stages
- **Evolution Triggers**: Shows level requirements, items needed, or special conditions
- **Interactive Cards**: Tap any Pokemon in the chain to view its details
- **Automatic Loading**: Fetches Pokemon data for all stages in the evolution chain
- **Dark Mode Support**: Adapts to system theme preferences

### Display Information

For each Pokemon in the evolution chain:
- Pokemon sprite/image
- Pokemon name (capitalized)
- Pokemon ID (Pokedex number)
- Evolution trigger (level, item, trade, etc.)

### Evolution Triggers

The component recognizes and displays various evolution triggers:
- **Level-based**: "Lv. 16", "Lv. 32", etc.
- **Item-based**: Shows item name (e.g., "fire stone", "moon stone")
- **Trade**: "Trade"
- **Happiness**: "Happiness 220"
- **Other conditions**: Displays the trigger name

### Integration

Evolution chains are automatically displayed on the Pokemon Detail Screen:
1. Navigate to any Pokemon's detail page
2. Scroll down to the "Evolution Chain" section
3. Swipe horizontally to view all evolution stages
4. Tap any Pokemon to navigate to its details

## Pokemon Comparison Tool

### Overview

The Pokemon Comparison Tool allows users to compare two Pokemon side-by-side, analyzing their stats, types, abilities, and attributes to help make informed decisions for team building and battles.

### Features

- **Side-by-Side Comparison**: Visual comparison of two Pokemon
- **Interactive Selection**: Search and select Pokemon to compare
- **Detailed Stats Analysis**: Compare all base stats with visual bars
- **Winner Highlighting**: Automatically highlights which Pokemon wins in each stat
- **Attribute Comparison**: Height, weight, and base experience
- **Type Display**: Shows Pokemon types with color-coded chips
- **Total Stats**: Displays total base stat value for overall comparison

### Accessing the Comparison Tool

1. From the PokeDex screen, tap the comparison icon (⚖️) in the header
2. Alternatively, navigate directly to "Pokemon Comparison" from any screen

### Using the Comparison Tool

#### Step 1: Select First Pokemon
1. Tap the empty card labeled "Tap to select Pokemon 1"
2. Search bar appears at the top
3. Search for a Pokemon by name
4. Tap a search result to select it

#### Step 2: Select Second Pokemon
1. Tap the empty card labeled "Tap to select Pokemon 2"
2. Search for and select the second Pokemon

#### Step 3: Compare
Once both Pokemon are selected:
- **Stats Comparison**: View side-by-side stat bars
- **Winner Indicators**: Stats where one Pokemon is superior are highlighted
- **Attributes**: Compare physical attributes (height, weight, experience)

#### Changing Pokemon
- Tap the X button on any Pokemon card to remove it and select a different one

### Comparison Metrics

#### Stats Compared
1. **HP** - Hit Points (health)
2. **Attack** - Physical attack power
3. **Defense** - Physical defense
4. **Sp. Atk** - Special attack power
5. **Sp. Def** - Special defense
6. **Speed** - Move order in battles

#### Attributes Compared
- **Height**: Displayed in meters
- **Weight**: Displayed in kilograms
- **Base Experience**: Experience gained when defeating this Pokemon

## Usage Examples

### Evolution Chain

```typescript
// The Evolution Chain component is automatically integrated into PokemonDetailScreen
import { EvolutionChain } from '../components';

// Usage in a screen
<EvolutionChain 
  evolutionChain={currentEvolutionChain} 
  loading={isLoadingDetail}
/>
```

### Pokemon Comparison Navigation

```typescript
import { useNavigation } from '@react-navigation/native';

const navigation = useNavigation();

// Navigate to comparison screen
navigation.navigate('PokemonComparison');
```

## Components

### EvolutionChain Component

**Location**: `src/components/EvolutionChain/`

**Props**:
- `evolutionChain: EvolutionChain | null` - The evolution chain data
- `loading?: boolean` - Loading state indicator

**Features**:
- Recursive rendering of evolution stages
- Horizontal scrolling for long chains
- Automatic Pokemon data fetching
- Navigation to Pokemon details on tap

### PokemonComparisonScreen

**Location**: `src/screens/PokemonComparisonScreen.tsx`

**Features**:
- Dual Pokemon selection
- Search integration
- Stats visualization with bars
- Responsive layout
- Dark mode support

## Navigation

### Routes Added

**PokemonComparison**: `undefined`
- Standalone screen for comparing Pokemon
- No parameters required
- Accessible from PokeDex header

### Navigation Updates

**AppNavigator.tsx**:
```typescript
<Stack.Screen
  name="PokemonComparison"
  component={PokemonComparisonScreen}
  options={{
    headerShown: false,
    presentation: 'card',
  }}
/>
```

## Technical Details

### Evolution Chain Structure

The evolution chain uses a recursive tree structure:

```typescript
interface EvolutionChain {
  id: number;
  chain: ChainLink;
}

interface ChainLink {
  species: NamedAPIResource;
  evolution_details: EvolutionDetail[];
  evolves_to: ChainLink[];
}
```

### Pokemon Data Loading

**Evolution Chain**:
1. Component receives evolution chain from store
2. Extracts all Pokemon names from the chain
3. Loads Pokemon data for each stage in parallel
4. Renders cards with loaded data

**Comparison Tool**:
1. User searches for Pokemon
2. API query returns matching Pokemon
3. Full Pokemon data loaded on selection
4. Stats and attributes displayed for comparison

### Performance Optimizations

- **Parallel Loading**: Multiple Pokemon loaded simultaneously
- **Image Caching**: Pokemon sprites cached for faster display
- **Debounced Search**: Search queries debounced to reduce API calls
- **Memoization**: Components and callbacks memoized to prevent unnecessary renders

### State Management

Evolution chain data is managed through `usePokemonStore`:
- `currentEvolutionChain`: Stores the active evolution chain
- `isLoadingDetail`: Loading state for species/evolution data
- `loadPokemonDetail`: Action to fetch evolution chain for a Pokemon

### API Integration

Uses the existing `pokemonApi` service:
- `getPokemonByName(name)`: Fetches individual Pokemon data
- `searchPokemon(query)`: Searches for Pokemon by name
- Evolution chain data loaded automatically with Pokemon species

### Styling

Both features follow the app's design system:
- Dark/light theme support
- Consistent spacing and typography
- Material Design 3 principles
- Platform-specific adaptations
- Accessible color contrasts

## Future Enhancements

Potential improvements for these features:

### Evolution Chain
1. **Multiple Evolution Paths**: Better visualization for Pokemon with multiple evolution branches (e.g., Eevee)
2. **Evolution Animations**: Animate transitions between stages
3. **Regional Forms**: Display regional variants in evolution chains
4. **Mega Evolutions**: Include Mega Evolution and Gigantamax forms

### Pokemon Comparison
1. **Multi-Pokemon Comparison**: Compare more than 2 Pokemon
2. **Ability Comparison**: Show and compare Pokemon abilities
3. **Move Comparison**: Compare available moves and move pools
4. **Type Effectiveness**: Calculate type advantages between compared Pokemon
5. **Save Comparisons**: Save and share comparison results
6. **Battle Simulation**: Simulate battles between compared Pokemon

## Troubleshooting

### Evolution Chain Not Loading
- **Issue**: Evolution chain shows "No evolution data available"
- **Solution**: Ensure Pokemon species data is loaded. Some Pokemon may not have evolution chains.

### Search Results Empty
- **Issue**: No results appear when searching
- **Solution**: Check internet connection. API queries require network access.

### Images Not Loading
- **Issue**: Pokemon images don't appear
- **Solution**: Verify internet connection and check image URLs from PokéAPI.

## Resources

- [PokéAPI Documentation](https://pokeapi.co/docs/v2)
- [Evolution Chain Endpoint](https://pokeapi.co/docs/v2#evolution-chains)
- [Pokemon Species Endpoint](https://pokeapi.co/docs/v2#pokemon-species)
- [React Navigation Docs](https://reactnavigation.org/docs/getting-started)

---

**Last Updated**: October 21, 2025
**Version**: 0.2.0
