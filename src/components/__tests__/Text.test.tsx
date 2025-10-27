import React from 'react';
import { render } from '@testing-library/react-native';
import { useColorScheme } from 'react-native';
import Text from '../Text';

// Mock useColorScheme
jest.mock('react-native/Libraries/Utilities/useColorScheme');
const mockUseColorScheme = useColorScheme as jest.MockedFunction<
  typeof useColorScheme
>;

describe('Text Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders correctly with default props', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { getByText } = render(<Text>Default Text</Text>);
      expect(getByText('Default Text')).toBeTruthy();
    });

    it('renders with default bodyMedium variant', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { getByText } = render(<Text>Body Text</Text>);
      const text = getByText('Body Text');
      expect(text).toBeTruthy();
    });

    it('renders empty text', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { root } = render(<Text>{''}</Text>);
      expect(root).toBeTruthy();
    });

    it('renders with children', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { getByText } = render(<Text>Child Content</Text>);
      expect(getByText('Child Content')).toBeTruthy();
    });
  });

  describe('Variants', () => {
    beforeEach(() => {
      mockUseColorScheme.mockReturnValue('light');
    });

    it('renders with displayLarge variant', () => {
      const { getByText } = render(
        <Text variant="displayLarge">Display Large</Text>
      );
      expect(getByText('Display Large')).toBeTruthy();
    });

    it('renders with displayMedium variant', () => {
      const { getByText } = render(
        <Text variant="displayMedium">Display Medium</Text>
      );
      expect(getByText('Display Medium')).toBeTruthy();
    });

    it('renders with displaySmall variant', () => {
      const { getByText } = render(
        <Text variant="displaySmall">Display Small</Text>
      );
      expect(getByText('Display Small')).toBeTruthy();
    });

    it('renders with headlineLarge variant', () => {
      const { getByText } = render(
        <Text variant="headlineLarge">Headline Large</Text>
      );
      expect(getByText('Headline Large')).toBeTruthy();
    });

    it('renders with headlineMedium variant', () => {
      const { getByText } = render(
        <Text variant="headlineMedium">Headline Medium</Text>
      );
      expect(getByText('Headline Medium')).toBeTruthy();
    });

    it('renders with headlineSmall variant', () => {
      const { getByText } = render(
        <Text variant="headlineSmall">Headline Small</Text>
      );
      expect(getByText('Headline Small')).toBeTruthy();
    });

    it('renders with titleLarge variant', () => {
      const { getByText } = render(
        <Text variant="titleLarge">Title Large</Text>
      );
      expect(getByText('Title Large')).toBeTruthy();
    });

    it('renders with titleMedium variant', () => {
      const { getByText } = render(
        <Text variant="titleMedium">Title Medium</Text>
      );
      expect(getByText('Title Medium')).toBeTruthy();
    });

    it('renders with titleSmall variant', () => {
      const { getByText } = render(<Text variant="titleSmall">Title Small</Text>);
      expect(getByText('Title Small')).toBeTruthy();
    });

    it('renders with labelLarge variant', () => {
      const { getByText } = render(<Text variant="labelLarge">Label Large</Text>);
      expect(getByText('Label Large')).toBeTruthy();
    });

    it('renders with labelMedium variant', () => {
      const { getByText } = render(
        <Text variant="labelMedium">Label Medium</Text>
      );
      expect(getByText('Label Medium')).toBeTruthy();
    });

    it('renders with labelSmall variant', () => {
      const { getByText } = render(<Text variant="labelSmall">Label Small</Text>);
      expect(getByText('Label Small')).toBeTruthy();
    });

    it('renders with bodyLarge variant', () => {
      const { getByText } = render(<Text variant="bodyLarge">Body Large</Text>);
      expect(getByText('Body Large')).toBeTruthy();
    });

    it('renders with bodyMedium variant', () => {
      const { getByText } = render(<Text variant="bodyMedium">Body Medium</Text>);
      expect(getByText('Body Medium')).toBeTruthy();
    });

    it('renders with bodySmall variant', () => {
      const { getByText } = render(<Text variant="bodySmall">Body Small</Text>);
      expect(getByText('Body Small')).toBeTruthy();
    });
  });

  describe('Color Scheme Adaptation', () => {
    it('uses white color in dark mode', () => {
      mockUseColorScheme.mockReturnValue('dark');
      const { getByText } = render(<Text>Dark Mode Text</Text>);
      
      const text = getByText('Dark Mode Text');
      expect(text.props.style).toContainEqual(
        expect.objectContaining({ color: '#ffffff' })
      );
    });

    it('uses black color in light mode', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { getByText } = render(<Text>Light Mode Text</Text>);
      
      const text = getByText('Light Mode Text');
      expect(text.props.style).toContainEqual(
        expect.objectContaining({ color: '#000000' })
      );
    });

    it('updates color when switching from light to dark', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { rerender, getByText } = render(<Text>Adaptive Text</Text>);
      
      let text = getByText('Adaptive Text');
      expect(text.props.style).toContainEqual(
        expect.objectContaining({ color: '#000000' })
      );

      mockUseColorScheme.mockReturnValue('dark');
      rerender(<Text>Adaptive Text</Text>);
      
      text = getByText('Adaptive Text');
      expect(text.props.style).toContainEqual(
        expect.objectContaining({ color: '#ffffff' })
      );
    });

    it('updates color when switching from dark to light', () => {
      mockUseColorScheme.mockReturnValue('dark');
      const { rerender, getByText } = render(<Text>Adaptive Text</Text>);
      
      let text = getByText('Adaptive Text');
      expect(text.props.style).toContainEqual(
        expect.objectContaining({ color: '#ffffff' })
      );

      mockUseColorScheme.mockReturnValue('light');
      rerender(<Text>Adaptive Text</Text>);
      
      text = getByText('Adaptive Text');
      expect(text.props.style).toContainEqual(
        expect.objectContaining({ color: '#000000' })
      );
    });
  });

  describe('Custom Styling', () => {
    beforeEach(() => {
      mockUseColorScheme.mockReturnValue('light');
    });

    it('applies custom style prop', () => {
      const customStyle = { fontSize: 20, fontWeight: 'bold' };
      const { getByText } = render(<Text style={customStyle}>Styled Text</Text>);
      
      const text = getByText('Styled Text');
      expect(text.props.style).toContainEqual(
        expect.objectContaining(customStyle)
      );
    });

    it('merges variant style with custom style', () => {
      const customStyle = { color: '#FF0000' };
      const { getByText } = render(
        <Text variant="headlineLarge" style={customStyle}>
          Custom Styled
        </Text>
      );
      
      const text = getByText('Custom Styled');
      expect(text.props.style).toContainEqual(
        expect.objectContaining(customStyle)
      );
    });

    it('applies multiple custom styles', () => {
      const customStyle = { fontSize: 18, color: '#00FF00', fontWeight: '600' };
      const { getByText } = render(
        <Text style={customStyle}>Multi-Styled</Text>
      );
      
      const text = getByText('Multi-Styled');
      expect(text.props.style).toContainEqual(
        expect.objectContaining(customStyle)
      );
    });
  });

  describe('React Native Text Props', () => {
    beforeEach(() => {
      mockUseColorScheme.mockReturnValue('light');
    });

    it('passes through numberOfLines prop', () => {
      const { getByText } = render(
        <Text numberOfLines={2}>Truncated Text</Text>
      );
      
      const text = getByText('Truncated Text');
      expect(text.props.numberOfLines).toBe(2);
    });

    it('passes through ellipsizeMode prop', () => {
      const { getByText } = render(
        <Text ellipsizeMode="middle">Ellipsized Text</Text>
      );
      
      const text = getByText('Ellipsized Text');
      expect(text.props.ellipsizeMode).toBe('middle');
    });

    it('passes through onPress prop', () => {
      const onPressMock = jest.fn();
      const { getByText } = render(
        <Text onPress={onPressMock}>Pressable Text</Text>
      );
      
      const text = getByText('Pressable Text');
      expect(text.props.onPress).toBe(onPressMock);
    });

    it('passes through testID prop', () => {
      const { getByTestID } = render(
        <Text testID="custom-text-id">Test ID Text</Text>
      );
      
      expect(getByTestID('custom-text-id')).toBeTruthy();
    });

    it('passes through accessibilityLabel prop', () => {
      const { getByText } = render(
        <Text accessibilityLabel="Accessible Text">Text</Text>
      );
      
      const text = getByText('Text');
      expect(text.props.accessibilityLabel).toBe('Accessible Text');
    });

    it('passes through selectable prop', () => {
      const { getByText } = render(<Text selectable>Selectable Text</Text>);
      
      const text = getByText('Selectable Text');
      expect(text.props.selectable).toBe(true);
    });
  });

  describe('Children Types', () => {
    beforeEach(() => {
      mockUseColorScheme.mockReturnValue('light');
    });

    it('renders string children', () => {
      const { getByText } = render(<Text>String Child</Text>);
      expect(getByText('String Child')).toBeTruthy();
    });

    it('renders number children', () => {
      const { getByText } = render(<Text>{42}</Text>);
      expect(getByText('42')).toBeTruthy();
    });

    it('renders nested Text components', () => {
      const { getByText } = render(
        <Text>
          Outer <Text>Inner</Text> Text
        </Text>
      );
      
      expect(getByText(/Outer.*Inner.*Text/)).toBeTruthy();
    });

    it('renders conditional children', () => {
      const showText = true;
      const { getByText } = render(
        <Text>{showText ? 'Visible' : 'Hidden'}</Text>
      );
      
      expect(getByText('Visible')).toBeTruthy();
    });

    it('renders template literal children', () => {
      const name = 'John';
      const { getByText } = render(<Text>{`Hello, ${name}!`}</Text>);
      expect(getByText('Hello, John!')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    beforeEach(() => {
      mockUseColorScheme.mockReturnValue('light');
    });

    it('handles null colorScheme gracefully', () => {
      mockUseColorScheme.mockReturnValue(null);
      const { getByText } = render(<Text>Null Scheme</Text>);
      
      const text = getByText('Null Scheme');
      // Should default to light mode color
      expect(text.props.style).toContainEqual(
        expect.objectContaining({ color: '#000000' })
      );
    });

    it('handles undefined colorScheme gracefully', () => {
      mockUseColorScheme.mockReturnValue(undefined as any);
      const { getByText } = render(<Text>Undefined Scheme</Text>);
      
      const text = getByText('Undefined Scheme');
      // Should default to light mode color
      expect(text.props.style).toContainEqual(
        expect.objectContaining({ color: '#000000' })
      );
    });

    it('handles long text content', () => {
      const longText = 'a'.repeat(1000);
      const { getByText } = render(<Text>{longText}</Text>);
      expect(getByText(longText)).toBeTruthy();
    });

    it('handles special characters', () => {
      const { getByText } = render(<Text>!@#$%^&*()</Text>);
      expect(getByText('!@#$%^&*()')).toBeTruthy();
    });

    it('handles Unicode characters', () => {
      const { getByText } = render(<Text>こんにちは 🎉 مرحبا</Text>);
      expect(getByText('こんにちは 🎉 مرحبا')).toBeTruthy();
    });

    it('handles newline characters', () => {
      const { getByText } = render(<Text>{'Line 1\nLine 2\nLine 3'}</Text>);
      expect(getByText(/Line 1.*Line 2.*Line 3/)).toBeTruthy();
    });
  });

  describe('Use Cases', () => {
    beforeEach(() => {
      mockUseColorScheme.mockReturnValue('light');
    });

    it('works as heading text', () => {
      const { getByText } = render(
        <Text variant="headlineLarge">Page Heading</Text>
      );
      expect(getByText('Page Heading')).toBeTruthy();
    });

    it('works as body paragraph text', () => {
      const { getByText } = render(
        <Text variant="bodyMedium">
          This is a paragraph of body text content.
        </Text>
      );
      expect(getByText('This is a paragraph of body text content.')).toBeTruthy();
    });

    it('works as label text', () => {
      const { getByText } = render(
        <Text variant="labelSmall">Form Label</Text>
      );
      expect(getByText('Form Label')).toBeTruthy();
    });

    it('works as error message', () => {
      const { getByText } = render(
        <Text variant="bodySmall" style={{ color: '#FF0000' }}>
          Error: Invalid input
        </Text>
      );
      expect(getByText('Error: Invalid input')).toBeTruthy();
    });

    it('works as link text', () => {
      const onPressMock = jest.fn();
      const { getByText } = render(
        <Text variant="bodyMedium" style={{ color: '#0000FF' }} onPress={onPressMock}>
          Click here
        </Text>
      );
      expect(getByText('Click here')).toBeTruthy();
    });
  });

  describe('Performance', () => {
    beforeEach(() => {
      mockUseColorScheme.mockReturnValue('light');
    });

    it('re-renders efficiently when variant changes', () => {
      const { rerender, getByText } = render(
        <Text variant="bodySmall">Text Content</Text>
      );
      
      expect(getByText('Text Content')).toBeTruthy();
      
      rerender(<Text variant="headlineLarge">Text Content</Text>);
      
      expect(getByText('Text Content')).toBeTruthy();
    });

    it('re-renders efficiently when children change', () => {
      const { rerender, getByText, queryByText } = render(
        <Text>Initial Text</Text>
      );
      
      expect(getByText('Initial Text')).toBeTruthy();
      
      rerender(<Text>Updated Text</Text>);
      
      expect(queryByText('Initial Text')).toBeNull();
      expect(getByText('Updated Text')).toBeTruthy();
    });

    it('re-renders efficiently when style changes', () => {
      const { rerender, getByText } = render(
        <Text style={{ color: '#FF0000' }}>Styled Text</Text>
      );
      
      let text = getByText('Styled Text');
      expect(text.props.style).toContainEqual(
        expect.objectContaining({ color: '#FF0000' })
      );
      
      rerender(<Text style={{ color: '#00FF00' }}>Styled Text</Text>);
      
      text = getByText('Styled Text');
      expect(text.props.style).toContainEqual(
        expect.objectContaining({ color: '#00FF00' })
      );
    });
  });
});
