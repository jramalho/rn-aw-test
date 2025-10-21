import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  useColorScheme,
  Pressable,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Button, SearchBar, Card } from '../components';
import { RootStackParamList, Pokemon } from '../types';
import { pokemonApi } from '../utils/pokemonApi';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 48) / 2;

type NavigationProp = StackNavigationProp<RootStackParamList>;

const PokemonComparisonScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation<NavigationProp>();

  const [pokemon1, setPokemon1] = useState<Pokemon | null>(null);
  const [pokemon2, setPokemon2] = useState<Pokemon | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Pokemon[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectingFor, setSelectingFor] = useState<1 | 2 | null>(null);

  const backgroundStyle = {
    backgroundColor: isDarkMode ? '#1a1a1a' : '#ffffff',
  };

  const textStyle = {
    color: isDarkMode ? '#ffffff' : '#000000',
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const results = await pokemonApi.searchPokemon(query);
      setSearchResults(results.slice(0, 5));
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectPokemon = async (pokemonName: string) => {
    try {
      const pokemon = await pokemonApi.getPokemonByName(pokemonName);
      if (selectingFor === 1) {
        setPokemon1(pokemon);
      } else if (selectingFor === 2) {
        setPokemon2(pokemon);
      }
      setSearchQuery('');
      setSearchResults([]);
      setSelectingFor(null);
    } catch (error) {
      console.error('Failed to load pokemon:', error);
    }
  };

  const getTypeColor = (type: string): string => {
    const typeColors: { [key: string]: string } = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC',
    };
    return typeColors[type.toLowerCase()] || '#A8A878';
  };

  const calculateStatTotal = (pokemon: Pokemon): number => {
    return pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
  };

  const renderPokemonCard = (pokemon: Pokemon | null, slot: 1 | 2) => {
    if (!pokemon) {
      return (
        <Pressable
          style={[
            styles.emptyCard,
            { backgroundColor: isDarkMode ? '#2a2a2a' : '#f8f9fa' },
          ]}
          onPress={() => setSelectingFor(slot)}
        >
          <Text style={[styles.emptyCardText, textStyle]}>
            Tap to select Pokemon {slot}
          </Text>
          <Text style={styles.emptyCardIcon}>🔍</Text>
        </Pressable>
      );
    }

    const statTotal = calculateStatTotal(pokemon);
    const primaryType = pokemon.types[0].type.name;
    const typeColor = getTypeColor(primaryType);

    return (
      <View style={styles.pokemonCardContainer}>
        <Pressable
          style={[styles.pokemonCard, { backgroundColor: isDarkMode ? '#2a2a2a' : '#f8f9fa' }]}
          onPress={() => navigation.navigate('PokemonDetail', { pokemon })}
        >
          {/* Header with clear button */}
          <View style={styles.cardHeader}>
            <Pressable
              style={styles.clearButton}
              onPress={() => slot === 1 ? setPokemon1(null) : setPokemon2(null)}
            >
              <Text style={styles.clearButtonText}>✕</Text>
            </Pressable>
          </View>

          {/* Pokemon Image */}
          <Image
            source={{
              uri:
                pokemon.sprites.other?.['official-artwork']?.front_default ||
                pokemon.sprites.front_default ||
                '',
            }}
            style={styles.pokemonImage}
            resizeMode="contain"
          />

          {/* Pokemon Name */}
          <Text style={[styles.pokemonName, textStyle]}>
            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
          </Text>

          {/* Pokemon ID */}
          <Text style={[styles.pokemonId, textStyle]}>
            #{String(pokemon.id).padStart(3, '0')}
          </Text>

          {/* Types */}
          <View style={styles.typesContainer}>
            {pokemon.types.map((type, index) => (
              <View
                key={index}
                style={[
                  styles.typeChip,
                  { backgroundColor: getTypeColor(type.type.name) },
                ]}
              >
                <Text style={styles.typeText}>{type.type.name}</Text>
              </View>
            ))}
          </View>

          {/* Total Stats */}
          <View style={styles.statTotalContainer}>
            <Text style={[styles.statTotalLabel, textStyle]}>Total Stats</Text>
            <Text style={[styles.statTotalValue, { color: typeColor }]}>
              {statTotal}
            </Text>
          </View>
        </Pressable>
      </View>
    );
  };

  const renderStatComparison = () => {
    if (!pokemon1 || !pokemon2) return null;

    const statNames = ['HP', 'Attack', 'Defense', 'Sp. Atk', 'Sp. Def', 'Speed'];
    
    return (
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, textStyle]}>Stats Comparison</Text>
        {pokemon1.stats.map((stat1, index) => {
          const stat2 = pokemon2.stats[index];
          const maxStat = Math.max(stat1.base_stat, stat2.base_stat);
          const percentage1 = (stat1.base_stat / maxStat) * 100;
          const percentage2 = (stat2.base_stat / maxStat) * 100;
          const winner = stat1.base_stat > stat2.base_stat ? 1 : stat1.base_stat === stat2.base_stat ? 0 : 2;

          return (
            <View key={index} style={styles.statRow}>
              <Text style={[styles.statName, textStyle]}>{statNames[index]}</Text>
              <View style={styles.statBarsContainer}>
                <View style={styles.statBarColumn}>
                  <View
                    style={[
                      styles.statBar,
                      styles.statBar1,
                      { width: `${percentage1}%` },
                      winner === 1 && styles.winnerBar,
                    ]}
                  />
                  <Text style={[styles.statValue, textStyle]}>{stat1.base_stat}</Text>
                </View>
                <View style={styles.statBarColumn}>
                  <View
                    style={[
                      styles.statBar,
                      styles.statBar2,
                      { width: `${percentage2}%` },
                      winner === 2 && styles.winnerBar,
                    ]}
                  />
                  <Text style={[styles.statValue, textStyle]}>{stat2.base_stat}</Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    );
  };

  const renderAttributeComparison = () => {
    if (!pokemon1 || !pokemon2) return null;

    return (
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, textStyle]}>Attributes</Text>
        <View style={styles.attributeRow}>
          <View style={styles.attributeColumn}>
            <Text style={[styles.attributeLabel, textStyle]}>Height</Text>
            <Text style={[styles.attributeValue, textStyle]}>
              {(pokemon1.height / 10).toFixed(1)} m
            </Text>
          </View>
          <View style={styles.attributeColumn}>
            <Text style={[styles.attributeLabel, textStyle]}>Height</Text>
            <Text style={[styles.attributeValue, textStyle]}>
              {(pokemon2.height / 10).toFixed(1)} m
            </Text>
          </View>
        </View>
        <View style={styles.attributeRow}>
          <View style={styles.attributeColumn}>
            <Text style={[styles.attributeLabel, textStyle]}>Weight</Text>
            <Text style={[styles.attributeValue, textStyle]}>
              {(pokemon1.weight / 10).toFixed(1)} kg
            </Text>
          </View>
          <View style={styles.attributeColumn}>
            <Text style={[styles.attributeLabel, textStyle]}>Weight</Text>
            <Text style={[styles.attributeValue, textStyle]}>
              {(pokemon2.weight / 10).toFixed(1)} kg
            </Text>
          </View>
        </View>
        <View style={styles.attributeRow}>
          <View style={styles.attributeColumn}>
            <Text style={[styles.attributeLabel, textStyle]}>Experience</Text>
            <Text style={[styles.attributeValue, textStyle]}>
              {pokemon1.base_experience}
            </Text>
          </View>
          <View style={styles.attributeColumn}>
            <Text style={[styles.attributeLabel, textStyle]}>Experience</Text>
            <Text style={[styles.attributeValue, textStyle]}>
              {pokemon2.base_experience}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, backgroundStyle, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>←</Text>
        </Pressable>
        <Text style={[styles.headerTitle, textStyle]}>Compare Pokemon</Text>
      </View>

      {/* Search Bar */}
      {selectingFor && (
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={handleSearch}
            placeholder={`Search for Pokemon ${selectingFor}`}
          />
          {isSearching && (
            <ActivityIndicator style={styles.searchLoader} color="#007AFF" />
          )}
          {searchResults.length > 0 && (
            <View style={[styles.searchResults, { backgroundColor: isDarkMode ? '#2a2a2a' : '#ffffff' }]}>
              {searchResults.map(result => (
                <Pressable
                  key={result.id}
                  style={styles.searchResultItem}
                  onPress={() => handleSelectPokemon(result.name)}
                >
                  <Image
                    source={{ uri: result.sprites.front_default || '' }}
                    style={styles.searchResultImage}
                  />
                  <Text style={[styles.searchResultText, textStyle]}>
                    {result.name.charAt(0).toUpperCase() + result.name.slice(1)}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      )}

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Pokemon Selection Cards */}
        <View style={styles.cardsContainer}>
          {renderPokemonCard(pokemon1, 1)}
          {renderPokemonCard(pokemon2, 2)}
        </View>

        {/* Comparison Sections */}
        {renderStatComparison()}
        {renderAttributeComparison()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 28,
    color: '#007AFF',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    zIndex: 10,
  },
  searchLoader: {
    marginTop: 8,
  },
  searchResults: {
    marginTop: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  searchResultImage: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  searchResultText: {
    fontSize: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  cardsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 16,
    marginBottom: 24,
  },
  pokemonCardContainer: {
    flex: 1,
  },
  emptyCard: {
    flex: 1,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 280,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#ccc',
  },
  emptyCardText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
  },
  emptyCardIcon: {
    fontSize: 32,
  },
  pokemonCard: {
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  clearButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ff3b30',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  pokemonImage: {
    width: '100%',
    height: 120,
    marginBottom: 12,
  },
  pokemonName: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  pokemonId: {
    fontSize: 12,
    textAlign: 'center',
    opacity: 0.6,
    marginBottom: 12,
  },
  typesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 12,
  },
  typeChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  statTotalContainer: {
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  statTotalLabel: {
    fontSize: 11,
    opacity: 0.6,
    marginBottom: 4,
  },
  statTotalValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  statRow: {
    marginBottom: 16,
  },
  statName: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 6,
  },
  statBarsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statBarColumn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statBar: {
    height: 20,
    borderRadius: 10,
  },
  statBar1: {
    backgroundColor: '#007AFF',
  },
  statBar2: {
    backgroundColor: '#34C759',
  },
  winnerBar: {
    opacity: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  statValue: {
    fontSize: 13,
    fontWeight: '600',
    minWidth: 30,
  },
  attributeRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  attributeColumn: {
    flex: 1,
    alignItems: 'center',
  },
  attributeLabel: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
  },
  attributeValue: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default PokemonComparisonScreen;
