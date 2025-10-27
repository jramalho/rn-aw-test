import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import AnimatedButton from '../AnimatedButton';

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

// Silence the warning: Animated: `useNativeDriver` is not supported
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

describe('AnimatedButton Component', () => {
  describe('Rendering', () => {
    it('renders correctly with default props', () => {
      const { getByText } = render(
        <AnimatedButton title="Click Me" onPress={jest.fn()} />
      );
      
      expect(getByText('Click Me')).toBeTruthy();
    });

    it('renders with primary variant by default', () => {
      const { getByText } = render(
        <AnimatedButton title="Primary" onPress={jest.fn()} />
      );
      
      expect(getByText('Primary')).toBeTruthy();
    });

    it('renders with secondary variant', () => {
      const { getByText } = render(
        <AnimatedButton title="Secondary" onPress={jest.fn()} variant="secondary" />
      );
      
      expect(getByText('Secondary')).toBeTruthy();
    });

    it('renders with outline variant', () => {
      const { getByText } = render(
        <AnimatedButton title="Outline" onPress={jest.fn()} variant="outline" />
      );
      
      expect(getByText('Outline')).toBeTruthy();
    });

    it('renders with small size', () => {
      const { getByText } = render(
        <AnimatedButton title="Small" onPress={jest.fn()} size="small" />
      );
      
      expect(getByText('Small')).toBeTruthy();
    });

    it('renders with medium size by default', () => {
      const { getByText } = render(
        <AnimatedButton title="Medium" onPress={jest.fn()} />
      );
      
      expect(getByText('Medium')).toBeTruthy();
    });

    it('renders with large size', () => {
      const { getByText } = render(
        <AnimatedButton title="Large" onPress={jest.fn()} size="large" />
      );
      
      expect(getByText('Large')).toBeTruthy();
    });

    it('shows loading indicator when loading', () => {
      const { queryByText, UNSAFE_getByType } = render(
        <AnimatedButton title="Loading" onPress={jest.fn()} loading={true} />
      );
      
      // Title should not be visible when loading
      expect(queryByText('Loading')).toBeNull();
      
      // ActivityIndicator should be present
      const { ActivityIndicator } = require('react-native');
      expect(UNSAFE_getByType(ActivityIndicator)).toBeTruthy();
    });

    it('renders with disabled state', () => {
      const { getByText } = render(
        <AnimatedButton title="Disabled" onPress={jest.fn()} disabled={true} />
      );
      
      expect(getByText('Disabled')).toBeTruthy();
    });
  });

  describe('Mode Prop Mapping', () => {
    it('maps contained mode to variant', () => {
      const { getByText } = render(
        <AnimatedButton
          title="Contained"
          onPress={jest.fn()}
          mode="contained"
          variant="primary"
        />
      );
      
      expect(getByText('Contained')).toBeTruthy();
    });

    it('maps outlined mode to outline variant', () => {
      const { getByText } = render(
        <AnimatedButton
          title="Outlined"
          onPress={jest.fn()}
          mode="outlined"
        />
      );
      
      expect(getByText('Outlined')).toBeTruthy();
    });

    it('maps text mode to variant', () => {
      const { getByText } = render(
        <AnimatedButton
          title="Text"
          onPress={jest.fn()}
          mode="text"
          variant="primary"
        />
      );
      
      expect(getByText('Text')).toBeTruthy();
    });

    it('maps elevated mode to variant', () => {
      const { getByText } = render(
        <AnimatedButton
          title="Elevated"
          onPress={jest.fn()}
          mode="elevated"
          variant="secondary"
        />
      );
      
      expect(getByText('Elevated')).toBeTruthy();
    });

    it('maps contained-tonal mode to variant', () => {
      const { getByText } = render(
        <AnimatedButton
          title="Tonal"
          onPress={jest.fn()}
          mode="contained-tonal"
          variant="primary"
        />
      );
      
      expect(getByText('Tonal')).toBeTruthy();
    });
  });

  describe('Interactions', () => {
    it('calls onPress when pressed', () => {
      const onPressMock = jest.fn();
      const { getByText } = render(
        <AnimatedButton title="Press Me" onPress={onPressMock} />
      );
      
      fireEvent.press(getByText('Press Me'));
      expect(onPressMock).toHaveBeenCalledTimes(1);
    });

    it('does not call onPress when disabled', () => {
      const onPressMock = jest.fn();
      const { getByText } = render(
        <AnimatedButton title="Disabled" onPress={onPressMock} disabled={true} />
      );
      
      fireEvent.press(getByText('Disabled'));
      expect(onPressMock).not.toHaveBeenCalled();
    });

    it('does not call onPress when loading', () => {
      const onPressMock = jest.fn();
      const { UNSAFE_getByType } = render(
        <AnimatedButton title="Loading" onPress={onPressMock} loading={true} />
      );
      
      const { Pressable } = require('react-native');
      const pressable = UNSAFE_getByType(Pressable);
      fireEvent.press(pressable);
      
      expect(onPressMock).not.toHaveBeenCalled();
    });

    it('handles onPress being undefined', () => {
      const { getByText } = render(<AnimatedButton title="No Handler" />);
      
      // Should not crash
      fireEvent.press(getByText('No Handler'));
    });

    it('calls onPress multiple times', () => {
      const onPressMock = jest.fn();
      const { getByText } = render(
        <AnimatedButton title="Multi Press" onPress={onPressMock} />
      );
      
      const button = getByText('Multi Press');
      fireEvent.press(button);
      fireEvent.press(button);
      fireEvent.press(button);
      
      expect(onPressMock).toHaveBeenCalledTimes(3);
    });
  });

  describe('Accessibility', () => {
    it('has proper accessibility role', () => {
      const { getByRole } = render(
        <AnimatedButton title="Accessible" onPress={jest.fn()} />
      );
      
      expect(getByRole('button')).toBeTruthy();
    });

    it('has proper accessibility label', () => {
      const { getByLabelText } = render(
        <AnimatedButton title="Button Label" onPress={jest.fn()} />
      );
      
      expect(getByLabelText('Button Label')).toBeTruthy();
    });

    it('indicates disabled state in accessibility', () => {
      const { getByRole } = render(
        <AnimatedButton title="Disabled" onPress={jest.fn()} disabled={true} />
      );
      
      const button = getByRole('button');
      expect(button.props.accessibilityState).toEqual(
        expect.objectContaining({ disabled: true })
      );
    });

    it('indicates loading state in accessibility', () => {
      const { getByRole } = render(
        <AnimatedButton title="Loading" onPress={jest.fn()} loading={true} />
      );
      
      const button = getByRole('button');
      expect(button.props.accessibilityState).toEqual(
        expect.objectContaining({ disabled: true })
      );
    });
  });

  describe('Loading State', () => {
    it('shows ActivityIndicator when loading', () => {
      const { UNSAFE_getByType } = render(
        <AnimatedButton title="Loading" onPress={jest.fn()} loading={true} />
      );
      
      const { ActivityIndicator } = require('react-native');
      expect(UNSAFE_getByType(ActivityIndicator)).toBeTruthy();
    });

    it('hides title when loading', () => {
      const { queryByText } = render(
        <AnimatedButton title="Hidden Title" onPress={jest.fn()} loading={true} />
      );
      
      expect(queryByText('Hidden Title')).toBeNull();
    });

    it('uses correct ActivityIndicator color for primary variant', () => {
      const { UNSAFE_getByType } = render(
        <AnimatedButton
          title="Loading"
          onPress={jest.fn()}
          loading={true}
          variant="primary"
        />
      );
      
      const { ActivityIndicator } = require('react-native');
      const indicator = UNSAFE_getByType(ActivityIndicator);
      expect(indicator.props.color).toBe('#ffffff');
    });

    it('uses correct ActivityIndicator color for outline variant', () => {
      const { UNSAFE_getByType } = render(
        <AnimatedButton
          title="Loading"
          onPress={jest.fn()}
          loading={true}
          variant="outline"
        />
      );
      
      const { ActivityIndicator } = require('react-native');
      const indicator = UNSAFE_getByType(ActivityIndicator);
      expect(indicator.props.color).toBe('#007AFF');
    });

    it('uses small size for ActivityIndicator', () => {
      const { UNSAFE_getByType } = render(
        <AnimatedButton title="Loading" onPress={jest.fn()} loading={true} />
      );
      
      const { ActivityIndicator } = require('react-native');
      const indicator = UNSAFE_getByType(ActivityIndicator);
      expect(indicator.props.size).toBe('small');
    });
  });

  describe('Disabled State', () => {
    it('is disabled when disabled prop is true', () => {
      const { getByRole } = render(
        <AnimatedButton title="Disabled" onPress={jest.fn()} disabled={true} />
      );
      
      const button = getByRole('button');
      expect(button.props.accessibilityState.disabled).toBe(true);
    });

    it('is disabled when loading prop is true', () => {
      const { getByRole } = render(
        <AnimatedButton title="Loading" onPress={jest.fn()} loading={true} />
      );
      
      const button = getByRole('button');
      expect(button.props.accessibilityState.disabled).toBe(true);
    });

    it('is not disabled by default', () => {
      const { getByRole } = render(
        <AnimatedButton title="Active" onPress={jest.fn()} />
      );
      
      const button = getByRole('button');
      expect(button.props.accessibilityState.disabled).toBe(false);
    });
  });

  describe('Edge Cases', () => {
    it('handles empty title', () => {
      const { root } = render(<AnimatedButton title="" onPress={jest.fn()} />);
      expect(root).toBeTruthy();
    });

    it('handles long title', () => {
      const longTitle = 'This is a very long button title that might wrap';
      const { getByText } = render(
        <AnimatedButton title={longTitle} onPress={jest.fn()} />
      );
      
      expect(getByText(longTitle)).toBeTruthy();
    });

    it('handles special characters in title', () => {
      const { getByText } = render(
        <AnimatedButton title="<Special> & 'Chars'" onPress={jest.fn()} />
      );
      
      expect(getByText("<Special> & 'Chars'")).toBeTruthy();
    });

    it('handles unicode in title', () => {
      const { getByText } = render(
        <AnimatedButton title="Click 🎉 Me" onPress={jest.fn()} />
      );
      
      expect(getByText('Click 🎉 Me')).toBeTruthy();
    });

    it('handles both disabled and loading states', () => {
      const onPressMock = jest.fn();
      const { queryByText, getByRole } = render(
        <AnimatedButton
          title="Button"
          onPress={onPressMock}
          disabled={true}
          loading={true}
        />
      );
      
      // Should show loading indicator
      expect(queryByText('Button')).toBeNull();
      
      // Should be disabled
      const button = getByRole('button');
      expect(button.props.accessibilityState.disabled).toBe(true);
      
      // Should not call onPress
      fireEvent.press(button);
      expect(onPressMock).not.toHaveBeenCalled();
    });
  });

  describe('Use Cases', () => {
    it('works as primary action button', () => {
      const { getByText } = render(
        <AnimatedButton
          title="Submit"
          onPress={jest.fn()}
          variant="primary"
          size="large"
        />
      );
      
      expect(getByText('Submit')).toBeTruthy();
    });

    it('works as secondary action button', () => {
      const { getByText } = render(
        <AnimatedButton
          title="Cancel"
          onPress={jest.fn()}
          variant="secondary"
          size="medium"
        />
      );
      
      expect(getByText('Cancel')).toBeTruthy();
    });

    it('works as link-style button', () => {
      const { getByText } = render(
        <AnimatedButton
          title="Learn More"
          onPress={jest.fn()}
          variant="outline"
          size="small"
        />
      );
      
      expect(getByText('Learn More')).toBeTruthy();
    });

    it('works with async operation', () => {
      const { getByText, rerender, queryByText, UNSAFE_getByType } = render(
        <AnimatedButton title="Save" onPress={jest.fn()} loading={false} />
      );
      
      expect(getByText('Save')).toBeTruthy();
      
      // Simulate async operation starting
      rerender(
        <AnimatedButton title="Save" onPress={jest.fn()} loading={true} />
      );
      
      const { ActivityIndicator } = require('react-native');
      expect(UNSAFE_getByType(ActivityIndicator)).toBeTruthy();
      expect(queryByText('Save')).toBeNull();
    });
  });

  describe('Performance', () => {
    it('re-renders efficiently when props change', () => {
      const { rerender, getByText } = render(
        <AnimatedButton title="Initial" onPress={jest.fn()} />
      );
      
      expect(getByText('Initial')).toBeTruthy();
      
      rerender(<AnimatedButton title="Updated" onPress={jest.fn()} />);
      
      expect(getByText('Updated')).toBeTruthy();
    });

    it('re-renders efficiently when variant changes', () => {
      const { rerender, getByText } = render(
        <AnimatedButton title="Button" onPress={jest.fn()} variant="primary" />
      );
      
      expect(getByText('Button')).toBeTruthy();
      
      rerender(
        <AnimatedButton title="Button" onPress={jest.fn()} variant="secondary" />
      );
      
      expect(getByText('Button')).toBeTruthy();
    });

    it('handles rapid state changes', () => {
      const { rerender, getByText, queryByText, UNSAFE_getByType } = render(
        <AnimatedButton title="Button" onPress={jest.fn()} loading={false} />
      );
      
      expect(getByText('Button')).toBeTruthy();
      
      rerender(
        <AnimatedButton title="Button" onPress={jest.fn()} loading={true} />
      );
      
      const { ActivityIndicator } = require('react-native');
      expect(UNSAFE_getByType(ActivityIndicator)).toBeTruthy();
      
      rerender(
        <AnimatedButton title="Button" onPress={jest.fn()} loading={false} />
      );
      
      expect(getByText('Button')).toBeTruthy();
    });
  });
});
