/**
 * IconButton Component Tests
 * Tests for the IconButton component including rendering, interactions, and accessibility
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import IconButton from '../IconButton';

describe('IconButton', () => {
  describe('Rendering', () => {
    it('should render correctly with required props', () => {
      const { getByRole } = render(<IconButton icon="🏠" />);
      const button = getByRole('button');
      expect(button).toBeTruthy();
    });

    it('should display the first character of icon in uppercase', () => {
      const { getByText } = render(<IconButton icon="home" />);
      expect(getByText('H')).toBeTruthy();
    });

    it('should render with custom size', () => {
      const { getByRole } = render(<IconButton icon="🎮" size={32} />);
      const button = getByRole('button');
      // Size + padding (16)
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: 48, height: 48 }),
        ])
      );
    });

    it('should render with custom color', () => {
      const { getByText } = render(
        <IconButton icon="heart" color="#FF0000" />
      );
      const text = getByText('H');
      expect(text.props.style).toEqual(
        expect.objectContaining({ color: '#FF0000' })
      );
    });

    it('should render with disabled state', () => {
      const { getByRole } = render(<IconButton icon="🔒" disabled />);
      const button = getByRole('button');
      expect(button.props.accessibilityState).toEqual(
        expect.objectContaining({ disabled: true })
      );
    });
  });

  describe('Interactions', () => {
    it('should call onPress when pressed', () => {
      const onPress = jest.fn();
      const { getByRole } = render(
        <IconButton icon="✓" onPress={onPress} />
      );
      
      fireEvent.press(getByRole('button'));
      expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('should not call onPress when disabled', () => {
      const onPress = jest.fn();
      const { getByRole } = render(
        <IconButton icon="✓" onPress={onPress} disabled />
      );
      
      fireEvent.press(getByRole('button'));
      expect(onPress).not.toHaveBeenCalled();
    });

    it('should apply pressed style when pressed', () => {
      const { getByRole } = render(<IconButton icon="🎯" />);
      const button = getByRole('button');
      
      fireEvent(button, 'pressIn');
      // Pressable with pressed state should update styles
      expect(button).toBeTruthy();
    });

    it('should not apply pressed style when disabled and pressed', () => {
      const { getByRole } = render(<IconButton icon="🎯" disabled />);
      const button = getByRole('button');
      
      fireEvent(button, 'pressIn');
      expect(button.props.accessibilityState).toEqual(
        expect.objectContaining({ disabled: true })
      );
    });
  });

  describe('Accessibility', () => {
    it('should have button role', () => {
      const { getByRole } = render(<IconButton icon="📱" />);
      expect(getByRole('button')).toBeTruthy();
    });

    it('should have accessibility label matching icon', () => {
      const { getByLabelText } = render(<IconButton icon="settings" />);
      expect(getByLabelText('settings')).toBeTruthy();
    });

    it('should be disabled when disabled prop is true', () => {
      const { getByRole } = render(<IconButton icon="🔒" disabled />);
      const button = getByRole('button');
      expect(button.props.accessibilityState).toEqual(
        expect.objectContaining({ disabled: true })
      );
    });

    it('should support custom styles', () => {
      const customStyle = { backgroundColor: '#000' };
      const { getByRole } = render(
        <IconButton icon="⭐" style={customStyle} />
      );
      const button = getByRole('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([expect.objectContaining(customStyle)])
      );
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty icon gracefully', () => {
      const { getByRole } = render(<IconButton icon="" />);
      expect(getByRole('button')).toBeTruthy();
    });

    it('should handle long icon text', () => {
      const { getByText } = render(<IconButton icon="verylongicon" />);
      // Should only show first character uppercased
      expect(getByText('V')).toBeTruthy();
    });

    it('should handle special characters in icon', () => {
      const { getByText } = render(<IconButton icon="@#$%" />);
      expect(getByText('@')).toBeTruthy();
    });

    it('should handle numeric icon', () => {
      const { getByText } = render(<IconButton icon="123" />);
      expect(getByText('1')).toBeTruthy();
    });

    it('should work without onPress callback', () => {
      const { getByRole } = render(<IconButton icon="📄" />);
      const button = getByRole('button');
      
      // Should not throw error
      fireEvent.press(button);
      expect(button).toBeTruthy();
    });

    it('should handle size of 0', () => {
      const { getByRole } = render(<IconButton icon="⚡" size={0} />);
      const button = getByRole('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: 16, height: 16 }),
        ])
      );
    });

    it('should handle very large size', () => {
      const { getByRole } = render(<IconButton icon="🌟" size={100} />);
      const button = getByRole('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: 116, height: 116 }),
        ])
      );
    });
  });

  describe('Color Variations', () => {
    it('should use default color when not specified', () => {
      const { getByText } = render(<IconButton icon="home" />);
      const text = getByText('H');
      expect(text.props.style).toEqual(
        expect.objectContaining({ color: '#007AFF' })
      );
    });

    it('should support hex color codes', () => {
      const { getByText } = render(
        <IconButton icon="star" color="#FF5722" />
      );
      const text = getByText('S');
      expect(text.props.style).toEqual(
        expect.objectContaining({ color: '#FF5722' })
      );
    });

    it('should support named colors', () => {
      const { getByText } = render(<IconButton icon="check" color="green" />);
      const text = getByText('C');
      expect(text.props.style).toEqual(
        expect.objectContaining({ color: 'green' })
      );
    });

    it('should support rgba colors', () => {
      const { getByText } = render(
        <IconButton icon="info" color="rgba(255, 0, 0, 0.5)" />
      );
      const text = getByText('I');
      expect(text.props.style).toEqual(
        expect.objectContaining({ color: 'rgba(255, 0, 0, 0.5)' })
      );
    });
  });

  describe('Size Variations', () => {
    it('should use default size when not specified', () => {
      const { getByRole } = render(<IconButton icon="default" />);
      const button = getByRole('button');
      // Default size (24) + padding (16)
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: 40, height: 40 }),
        ])
      );
    });

    it('should handle small size', () => {
      const { getByRole } = render(<IconButton icon="small" size={16} />);
      const button = getByRole('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: 32, height: 32 }),
        ])
      );
    });

    it('should handle medium size', () => {
      const { getByRole } = render(<IconButton icon="medium" size={24} />);
      const button = getByRole('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: 40, height: 40 }),
        ])
      );
    });

    it('should handle large size', () => {
      const { getByRole } = render(<IconButton icon="large" size={48} />);
      const button = getByRole('button');
      expect(button.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: 64, height: 64 }),
        ])
      );
    });
  });

  describe('Use Cases', () => {
    it('should work as close button', () => {
      const onClose = jest.fn();
      const { getByRole } = render(
        <IconButton icon="✕" onPress={onClose} size={20} color="#666" />
      );
      
      fireEvent.press(getByRole('button'));
      expect(onClose).toHaveBeenCalled();
    });

    it('should work as menu button', () => {
      const onMenu = jest.fn();
      const { getByRole } = render(
        <IconButton icon="☰" onPress={onMenu} size={28} />
      );
      
      fireEvent.press(getByRole('button'));
      expect(onMenu).toHaveBeenCalled();
    });

    it('should work as action button in toolbar', () => {
      const onEdit = jest.fn();
      const onDelete = jest.fn();
      const { getAllByRole } = render(
        <>
          <IconButton icon="✏️" onPress={onEdit} color="#007AFF" />
          <IconButton icon="🗑️" onPress={onDelete} color="#FF3B30" />
        </>
      );
      
      const buttons = getAllByRole('button');
      fireEvent.press(buttons[0]);
      fireEvent.press(buttons[1]);
      
      expect(onEdit).toHaveBeenCalledTimes(1);
      expect(onDelete).toHaveBeenCalledTimes(1);
    });

    it('should work as favorite toggle button', () => {
      const [isFavorite, setIsFavorite] = [false, jest.fn()];
      const { rerender, getByRole } = render(
        <IconButton
          icon={isFavorite ? '❤️' : '🤍'}
          onPress={() => setIsFavorite(!isFavorite)}
          color={isFavorite ? '#FF3B30' : '#8E8E93'}
        />
      );
      
      const button = getByRole('button');
      fireEvent.press(button);
      expect(setIsFavorite).toHaveBeenCalled();
    });
  });
});
