# Internationalization (i18n)

This document provides a comprehensive guide to using internationalization in the RN AW Test project.

## Overview

The app uses **react-i18next** for internationalization, providing support for multiple languages with automatic persistence of user preferences.

## Features

- **Multiple Languages**: English, Portuguese (Português), and Spanish (Español)
- **Persistent Storage**: User language preference saved using AsyncStorage
- **Easy Integration**: Simple hook-based API with TypeScript support
- **Comprehensive Translations**: All app strings translated
- **Fallback Support**: Automatic fallback to English if translation missing

## Installation

All required dependencies are already installed:

```bash
npm install react-i18next i18next @react-native-async-storage/async-storage
```

## Usage

### Basic Translation Hook

Use the `useTranslation` hook in any React component:

```typescript
import { useTranslation } from 'react-i18next';

const MyComponent = () => {
  const { t } = useTranslation();
  
  return (
    <Text>{t('common.loading')}</Text>
  );
};
```

### With Interpolation

Pass variables to translations:

```typescript
const { t } = useTranslation();

// Translation: "Welcome back, {{name}}!"
<Text>{t('auth.welcomeBack', { name: user.name })}</Text>
```

### Current Language

Get the current language code:

```typescript
const { i18n } = useTranslation();
const currentLanguage = i18n.language; // 'en', 'pt', or 'es'
```

### Change Language

Use the helper function to change language:

```typescript
import { changeLanguage } from '../i18n';

await changeLanguage('pt'); // Switch to Portuguese
```

## Translation Keys Structure

Translations are organized by feature:

```json
{
  "common": {
    "ok": "OK",
    "cancel": "Cancel",
    "save": "Save"
  },
  "auth": {
    "login": "Login",
    "password": "Password"
  },
  "pokemon": {
    "search": "Search",
    "favorites": "Favorites"
  }
}
```

### Available Categories

- **`common`** - Common UI strings (buttons, actions, states)
- **`navigation`** - Navigation labels and titles
- **`auth`** - Authentication and login flows
- **`pokemon`** - Pokemon-related features
- **`team`** - Team management
- **`battle`** - Battle system
- **`tournament`** - Tournament features
- **`settings`** - App settings
- **`notifications`** - Notification messages
- **`profile`** - User profile
- **`errors`** - Error messages

## Language Selector

Access the language selector from Settings:

1. Open **Settings** screen
2. Tap **🌐 Language**
3. Select your preferred language
4. Tap **OK** when prompted

## Adding New Languages

To add a new language:

### 1. Create Translation File

Create a new JSON file in `src/i18n/locales/`:

```bash
touch src/i18n/locales/fr.json
```

### 2. Add Translations

Copy the structure from `en.json` and translate all strings:

```json
{
  "common": {
    "ok": "OK",
    "cancel": "Annuler",
    "save": "Enregistrer"
  }
}
```

### 3. Register Language

Update `src/i18n/index.ts`:

```typescript
import fr from './locales/fr.json';

const resources = {
  en: { translation: en },
  pt: { translation: pt },
  es: { translation: es },
  fr: { translation: fr }, // Add new language
};
```

### 4. Update Language List

Add to `getAvailableLanguages()`:

```typescript
export const getAvailableLanguages = () => {
  return [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
    { code: 'es', name: 'Spanish', nativeName: 'Español' },
    { code: 'fr', name: 'French', nativeName: 'Français' }, // Add new language
  ];
};
```

## Adding New Translation Keys

To add new translatable strings:

### 1. Add to English File

Add the key to `src/i18n/locales/en.json`:

```json
{
  "pokemon": {
    "evolutionChain": "Evolution Chain"
  }
}
```

### 2. Add to All Other Languages

Add the same key to `pt.json`, `es.json`, etc.:

```json
// pt.json
{
  "pokemon": {
    "evolutionChain": "Cadeia de Evolução"
  }
}

// es.json
{
  "pokemon": {
    "evolutionChain": "Cadena de Evolución"
  }
}
```

### 3. Use in Code

Access the translation in your component:

```typescript
const { t } = useTranslation();

<Text>{t('pokemon.evolutionChain')}</Text>
```

## Best Practices

### 1. Use Descriptive Keys

```typescript
// ✅ Good - Descriptive and organized
t('pokemon.details.baseStats')

// ❌ Bad - Too generic
t('stats')
```

### 2. Keep Keys Shallow

```typescript
// ✅ Good - Max 3 levels deep
t('auth.login.error')

// ❌ Bad - Too nested
t('screens.auth.login.form.fields.error')
```

### 3. Group Related Keys

Keep related translations together:

```json
{
  "battle": {
    "attack": "Attack",
    "defend": "Defend",
    "useItem": "Use Item",
    "run": "Run"
  }
}
```

### 4. Use Interpolation

For dynamic content:

```typescript
// ✅ Good - Use interpolation
t('pokemon.fainted', { pokemon: 'Pikachu' })

// ❌ Bad - String concatenation
'Pikachu' + t('pokemon.fainted')
```

### 5. Fallback to English

Always provide English translations as fallback:

```json
// en.json - Always complete
{
  "feature": {
    "newKey": "New Feature"
  }
}
```

## Testing Translations

### Manual Testing

1. Change language in Settings → Language
2. Navigate through app screens
3. Verify all text displays correctly
4. Check for missing translations (will show key name)

### Automated Testing

Test translation keys exist:

```typescript
import i18n from '../i18n';

describe('Translations', () => {
  it('should have auth.login translation', () => {
    expect(i18n.t('auth.login')).toBeDefined();
    expect(i18n.t('auth.login')).not.toBe('auth.login');
  });
});
```

## Common Issues

### Missing Translation

**Problem**: Seeing translation keys instead of text

```
// Displays: "pokemon.searchPlaceholder"
```

**Solution**: Add the missing key to all language files

### Wrong Language Loading

**Problem**: App starts in wrong language

**Solution**: Check AsyncStorage or use device language detection:

```typescript
import { NativeModules, Platform } from 'react-native';

const deviceLanguage = Platform.OS === 'ios'
  ? NativeModules.SettingsManager.settings.AppleLocale ||
    NativeModules.SettingsManager.settings.AppleLanguages[0]
  : NativeModules.I18nManager.localeIdentifier;

const languageCode = deviceLanguage.split('_')[0]; // 'en', 'pt', 'es'
```

### Interpolation Not Working

**Problem**: Variables not showing in translated text

**Solution**: Check variable names match:

```typescript
// Translation: "Welcome {{userName}}"

// ✅ Correct
t('auth.welcome', { userName: 'John' })

// ❌ Wrong - Different variable name
t('auth.welcome', { name: 'John' })
```

## RTL (Right-to-Left) Support

For RTL languages (Arabic, Hebrew), update i18n config:

```typescript
import { I18nManager } from 'react-native';

i18n.on('languageChanged', (lng) => {
  const isRTL = ['ar', 'he'].includes(lng);
  I18nManager.forceRTL(isRTL);
});
```

## Performance Considerations

- **Lazy Loading**: Translation files loaded on demand
- **AsyncStorage**: Language preference cached locally
- **No Re-renders**: Changing language only updates text, not component tree
- **Bundle Size**: ~20KB total for all translation files

## File Structure

```
src/
├── i18n/
│   ├── index.ts              # i18n configuration
│   └── locales/
│       ├── en.json           # English translations
│       ├── pt.json           # Portuguese translations
│       └── es.json           # Spanish translations
├── screens/
│   └── LanguageSelectorScreen.tsx  # Language selection UI
```

## API Reference

### `useTranslation()`

React hook for accessing translations:

```typescript
const { t, i18n } = useTranslation();

// t(key, options?) - Translate a key
const text = t('common.ok');
const greeting = t('auth.welcome', { name: 'John' });

// i18n.language - Current language code
const currentLang = i18n.language; // 'en', 'pt', 'es'
```

### `changeLanguage(code: string)`

Change the app language:

```typescript
import { changeLanguage } from '../i18n';

await changeLanguage('pt'); // Switch to Portuguese
```

### `getAvailableLanguages()`

Get list of supported languages:

```typescript
import { getAvailableLanguages } from '../i18n';

const languages = getAvailableLanguages();
// [
//   { code: 'en', name: 'English', nativeName: 'English' },
//   { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
//   { code: 'es', name: 'Spanish', nativeName: 'Español' }
// ]
```

### `loadSavedLanguage()`

Load saved language preference (called on app start):

```typescript
import { loadSavedLanguage } from '../i18n';

await loadSavedLanguage();
```

## Migration Guide

### From Hardcoded Strings

Replace hardcoded strings with translation keys:

**Before:**
```typescript
<Button title="Login" onPress={handleLogin} />
<Text>Search Pokémon...</Text>
```

**After:**
```typescript
<Button title={t('auth.login')} onPress={handleLogin} />
<Text>{t('pokemon.searchPlaceholder')}</Text>
```

## Resources

- **react-i18next Documentation**: https://react.i18next.com/
- **i18next Documentation**: https://www.i18next.com/
- **React Native Localization Guide**: https://reactnative.dev/docs/localization

## Contributing

When adding new features:

1. Add translation keys to all language files
2. Use descriptive key names
3. Test in multiple languages
4. Update this documentation if adding new categories

---

**Implementation Date**: October 22, 2025  
**Status**: Production Ready ✅
