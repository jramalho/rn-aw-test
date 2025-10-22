import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  containerDark: {
    backgroundColor: '#121212',
  },
  content: {
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 24,
    marginTop: 8,
  },
  headerDark: {
    color: '#FFFFFF',
  },
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  languageItemDark: {
    backgroundColor: '#1E1E1E',
    shadowOpacity: 0.15,
  },
  languageItemSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  languageItemSelectedDark: {
    borderColor: '#0A84FF',
    backgroundColor: '#1A2A3A',
  },
  languageItemPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  languageInfo: {
    flex: 1,
  },
  languageName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  languageNameDark: {
    color: '#FFFFFF',
  },
  languageNameSelected: {
    color: '#007AFF',
  },
  languageCode: {
    fontSize: 14,
    color: '#666666',
  },
  languageCodeDark: {
    color: '#A0A0A0',
  },
  checkmark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  checkmarkDark: {
    backgroundColor: '#0A84FF',
  },
  checkmarkText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
