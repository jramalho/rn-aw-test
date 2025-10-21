import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  ActivityIndicator,
  useColorScheme,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import type { EvolutionChain, ChainLink, Pokemon, RootStackParamList } from '../../types';
import { pokemonApi } from '../../utils/pokemonApi';
import { styles } from './styles';

interface EvolutionChainProps {
  evolutionChain: EvolutionChain | null;
  loading?: boolean;
}

type NavigationProp = StackNavigationProp<RootStackParamList>;

const EvolutionChainComponent: React.FC<EvolutionChainProps> = ({
  evolutionChain,
  loading = false,
}) => {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation<NavigationProp>();
  const [pokemonData, setPokemonData] = useState<Record<string, Pokemon>>({});
  const [loadingPokemon, setLoadingPokemon] = useState(false);

  useEffect(() => {
    if (evolutionChain) {
      loadPokemonData(evolutionChain.chain);
    }
  }, [evolutionChain]);

  const extractPokemonNames = (chain: ChainLink): string[] => {
    const names = [chain.species.name];
    chain.evolves_to.forEach(evolution => {
      names.push(...extractPokemonNames(evolution));
    });
    return names;
  };

  const loadPokemonData = async (chain: ChainLink) => {
    setLoadingPokemon(true);
    try {
      const names = extractPokemonNames(chain);
      const promises = names.map(name => pokemonApi.getPokemonByName(name));
      const results = await Promise.all(promises);
      
      const dataMap: Record<string, Pokemon> = {};
      results.forEach(pokemon => {
        dataMap[pokemon.name] = pokemon;
      });
      
      setPokemonData(dataMap);
    } catch (error) {
      console.error('Failed to load evolution pokemon data:', error);
    } finally {
      setLoadingPokemon(false);
    }
  };

  const handlePokemonPress = (pokemon: Pokemon) => {
    navigation.navigate('PokemonDetail', { pokemon });
  };

  const getEvolutionTrigger = (details: any[]): string => {
    if (!details || details.length === 0) return '';
    
    const detail = details[0];
    if (detail.min_level) {
      return `Lv. ${detail.min_level}`;
    }
    if (detail.item) {
      return detail.item.name.replace('-', ' ');
    }
    if (detail.trigger.name === 'trade') {
      return 'Trade';
    }
    if (detail.min_happiness) {
      return `Happiness ${detail.min_happiness}`;
    }
    return detail.trigger.name;
  };

  const renderEvolutionStage = (chain: ChainLink, level: number = 0) => {
    const pokemon = pokemonData[chain.species.name];
    if (!pokemon) return null;

    const cardBg = isDarkMode ? '#2a2a2a' : '#f8f9fa';
    const textColor = isDarkMode ? '#ffffff' : '#000000';
    const triggerBg = isDarkMode ? '#1a1a1a' : '#e8e8e8';

    return (
      <View key={pokemon.id} style={styles.stageContainer}>
        <Pressable
          style={[styles.pokemonCard, { backgroundColor: cardBg }]}
          onPress={() => handlePokemonPress(pokemon)}
        >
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
          <Text style={[styles.pokemonName, { color: textColor }]}>
            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
          </Text>
          <Text style={[styles.pokemonId, { color: textColor }]}>
            #{String(pokemon.id).padStart(3, '0')}
          </Text>
        </Pressable>

        {chain.evolves_to.length > 0 && (
          <>
            {chain.evolves_to.map((evolution, index) => (
              <View key={`${evolution.species.name}-${index}`} style={styles.evolutionContainer}>
                <View style={styles.arrowContainer}>
                  <Text style={styles.arrowIcon}>→</Text>
                  {evolution.evolution_details.length > 0 && (
                    <View style={[styles.triggerBadge, { backgroundColor: triggerBg }]}>
                      <Text style={[styles.triggerText, { color: textColor }]}>
                        {getEvolutionTrigger(evolution.evolution_details)}
                      </Text>
                    </View>
                  )}
                </View>
                {renderEvolutionStage(evolution, level + 1)}
              </View>
            ))}
          </>
        )}
      </View>
    );
  };

  if (loading || loadingPokemon) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading evolution chain...</Text>
      </View>
    );
  }

  if (!evolutionChain) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No evolution data available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {renderEvolutionStage(evolutionChain.chain)}
      </ScrollView>
    </View>
  );
};

export default EvolutionChainComponent;
