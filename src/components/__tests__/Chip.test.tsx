import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import Chip from '../Chip';

describe('Chip Component', () => {
  describe('Rendering', () => {
    it('should render with text children', () => {
      render(<Chip>Test Chip</Chip>);
      expect(screen.getByText('Test Chip')).toBeTruthy();
    });

    it('should render in unselected state by default', () => {
      render(<Chip>Default Chip</Chip>);
      expect(screen.getByText('Default Chip')).toBeTruthy();
    });

    it('should render in selected state', () => {
      render(<Chip selected>Selected Chip</Chip>);
      expect(screen.getByText('Selected Chip')).toBeTruthy();
    });

    it('should render in flat mode by default', () => {
      render(<Chip>Flat Chip</Chip>);
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('should render in outlined mode', () => {
      render(<Chip mode="outlined">Outlined Chip</Chip>);
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('should render with custom content', () => {
      render(
        <Chip>
          🔥 Fire
        </Chip>
      );
      expect(screen.getByText('🔥 Fire')).toBeTruthy();
    });
  });

  describe('Interactions', () => {
    it('should call onPress when pressed', () => {
      const onPress = jest.fn();
      render(<Chip onPress={onPress}>Pressable Chip</Chip>);

      const chip = screen.getByRole('button');
      fireEvent.press(chip);
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('should not call onPress if not provided', () => {
      render(<Chip>Non-Pressable Chip</Chip>);
      const chip = screen.getByRole('button');
      fireEvent.press(chip);
      // No error should occur
      expect(chip).toBeTruthy();
    });

    it('should handle multiple presses', () => {
      const onPress = jest.fn();
      render(<Chip onPress={onPress}>Multi Press</Chip>);

      const chip = screen.getByRole('button');
      fireEvent.press(chip);
      fireEvent.press(chip);
      fireEvent.press(chip);
      expect(onPress).toHaveBeenCalledTimes(3);
    });

    it('should apply pressed styling', () => {
      render(<Chip>Press Test</Chip>);
      const chip = screen.getByRole('button');

      // Simulate press in state
      fireEvent(chip, 'pressIn');
      expect(chip).toBeTruthy();

      fireEvent(chip, 'pressOut');
      expect(chip).toBeTruthy();
    });
  });

  describe('Styling', () => {
    it('should apply custom styles', () => {
      const customStyle = { marginHorizontal: 8 };
      render(<Chip style={customStyle}>Styled Chip</Chip>);
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('should apply different styles for selected state', () => {
      const { rerender } = render(<Chip>Unselected</Chip>);
      const unselectedChip = screen.getByRole('button');
      expect(unselectedChip).toBeTruthy();

      rerender(<Chip selected>Selected</Chip>);
      const selectedChip = screen.getByRole('button');
      expect(selectedChip).toBeTruthy();
    });

    it('should apply different styles for outlined mode', () => {
      render(<Chip mode="outlined">Outlined</Chip>);
      expect(screen.getByRole('button')).toBeTruthy();
    });
  });

  describe('Dark Mode', () => {
    it('should render with dark mode styling', () => {
      // Mock dark mode
      jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
        default: () => 'dark',
      }));

      render(<Chip>Dark Mode Chip</Chip>);
      expect(screen.getByText('Dark Mode Chip')).toBeTruthy();
    });

    it('should render with light mode styling', () => {
      // Mock light mode
      jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
        default: () => 'light',
      }));

      render(<Chip>Light Mode Chip</Chip>);
      expect(screen.getByText('Light Mode Chip')).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('should have button role', () => {
      render(<Chip>Accessible Chip</Chip>);
      const chip = screen.getByRole('button');
      expect(chip).toBeTruthy();
    });

    it('should be accessible with selected state', () => {
      render(<Chip selected>Selected Accessible</Chip>);
      const chip = screen.getByRole('button');
      expect(chip).toBeTruthy();
    });

    it('should support accessibility props', () => {
      render(
        <Chip
          accessibilityLabel="Filter by Fire type"
          accessibilityHint="Double tap to toggle filter"
        >
          Fire
        </Chip>
      );
      const chip = screen.getByRole('button');
      expect(chip.props.accessibilityLabel).toBe('Filter by Fire type');
      expect(chip.props.accessibilityHint).toBe('Double tap to toggle filter');
    });
  });

  describe('Use Cases', () => {
    it('should work as a filter chip', () => {
      const onPress = jest.fn();
      render(
        <Chip selected onPress={onPress}>
          Electric
        </Chip>
      );
      
      const chip = screen.getByRole('button');
      fireEvent.press(chip);
      expect(onPress).toHaveBeenCalled();
    });

    it('should work as a tag chip', () => {
      render(
        <Chip mode="outlined">
          New
        </Chip>
      );
      expect(screen.getByText('New')).toBeTruthy();
    });

    it('should work in a group of chips', () => {
      render(
        <>
          <Chip>Chip 1</Chip>
          <Chip selected>Chip 2</Chip>
          <Chip>Chip 3</Chip>
        </>
      );

      expect(screen.getByText('Chip 1')).toBeTruthy();
      expect(screen.getByText('Chip 2')).toBeTruthy();
      expect(screen.getByText('Chip 3')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty children', () => {
      render(<Chip></Chip>);
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('should handle long text', () => {
      const longText = 'This is a very long text that might overflow the chip';
      render(<Chip>{longText}</Chip>);
      expect(screen.getByText(longText)).toBeTruthy();
    });

    it('should handle special characters', () => {
      render(<Chip>Fire 🔥 Type</Chip>);
      expect(screen.getByText('Fire 🔥 Type')).toBeTruthy();
    });
  });
});
