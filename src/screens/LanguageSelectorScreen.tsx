import React from 'react';
import {
  View,
  ScrollView,
  Pressable,
  Alert,
  useColorScheme,
} from 'react-native';
import { Text } from '../components';
import { useTranslation } from 'react-i18next';
import { changeLanguage, getAvailableLanguages } from '../i18n';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { styles } from './LanguageSelectorScreen.styles';

type Props = NativeStackScreenProps<RootStackParamList, 'LanguageSelector'>;

const LanguageSelectorScreen: React.FC<Props> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const currentLanguage = i18n.language;
  const languages = getAvailableLanguages();

  const handleLanguageChange = async (languageCode: string) => {
    try {
      await changeLanguage(languageCode);
      Alert.alert(
        t('common.success'),
        t('settings.languageChanged'),
        [{ text: t('common.ok'), onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert(
        t('common.error'),
        t('errors.generic'),
        [{ text: t('common.ok') }]
      );
    }
  };

  return (
    <View style={[styles.container, isDarkMode && styles.containerDark]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.header, isDarkMode && styles.headerDark]}>
          {t('settings.selectLanguage')}
        </Text>

        {languages.map(language => {
          const isSelected = currentLanguage === language.code;
          
          return (
            <Pressable
              key={language.code}
              style={({ pressed }) => [
                styles.languageItem,
                isDarkMode && styles.languageItemDark,
                isSelected && styles.languageItemSelected,
                isDarkMode && isSelected && styles.languageItemSelectedDark,
                pressed && styles.languageItemPressed,
              ]}
              onPress={() => handleLanguageChange(language.code)}
            >
              <View style={styles.languageInfo}>
                <Text style={[
                  styles.languageName,
                  isDarkMode && styles.languageNameDark,
                  isSelected && styles.languageNameSelected,
                ]}>
                  {language.nativeName}
                </Text>
                <Text style={[
                  styles.languageCode,
                  isDarkMode && styles.languageCodeDark,
                ]}>
                  {language.name}
                </Text>
              </View>
              
              {isSelected && (
                <View style={[
                  styles.checkmark,
                  isDarkMode && styles.checkmarkDark,
                ]}>
                  <Text style={styles.checkmarkText}>✓</Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default React.memo(LanguageSelectorScreen);
