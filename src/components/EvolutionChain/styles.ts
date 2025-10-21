import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
  },
  scrollContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#666',
    fontSize: 14,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#666',
    fontSize: 14,
  },
  stageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pokemonCard: {
    width: 120,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pokemonImage: {
    width: 80,
    height: 80,
    marginBottom: 8,
  },
  pokemonName: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  pokemonId: {
    fontSize: 12,
    opacity: 0.6,
  },
  evolutionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowContainer: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  arrowIcon: {
    fontSize: 24,
    color: '#007AFF',
    marginBottom: 4,
  },
  triggerBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  triggerText: {
    fontSize: 11,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
});
