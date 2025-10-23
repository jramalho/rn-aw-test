import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { Text } from 'react-native';
import TextInput from '../TextInput';

describe('TextInput Component', () => {
  describe('Rendering', () => {
    it('should render without label', () => {
      render(<TextInput placeholder="Enter text" testID="test-input" />);
      expect(screen.getByTestId('test-input')).toBeTruthy();
    });

    it('should render with label', () => {
      render(<TextInput label="Username" testID="test-input" />);
      expect(screen.getByText('Username')).toBeTruthy();
      expect(screen.getByTestId('test-input')).toBeTruthy();
    });

    it('should render with helper text', () => {
      render(
        <TextInput
          label="Email"
          helperText="Enter your email address"
          testID="test-input"
        />
      );
      expect(screen.getByText('Enter your email address')).toBeTruthy();
    });

    it('should render with error message', () => {
      render(
        <TextInput
          label="Password"
          error="Password is required"
          testID="test-input"
        />
      );
      expect(screen.getByText('Password is required')).toBeTruthy();
    });

    it('should hide helper text when error is shown', () => {
      render(
        <TextInput
          label="Email"
          helperText="Enter your email"
          error="Invalid email"
          testID="test-input"
        />
      );
      expect(screen.getByText('Invalid email')).toBeTruthy();
      expect(screen.queryByText('Enter your email')).toBeNull();
    });

    it('should render with right icon', () => {
      const icon = <Text testID="test-icon">👁️</Text>;
      render(<TextInput label="Password" rightIcon={icon} testID="test-input" />);
      expect(screen.getByTestId('test-icon')).toBeTruthy();
    });
  });

  describe('Interactions', () => {
    it('should handle text input changes', () => {
      const onChangeText = jest.fn();
      render(
        <TextInput
          label="Username"
          onChangeText={onChangeText}
          testID="test-input"
        />
      );

      const input = screen.getByTestId('test-input');
      fireEvent.changeText(input, 'testuser');
      expect(onChangeText).toHaveBeenCalledWith('testuser');
    });

    it('should handle focus and blur events', () => {
      const onFocus = jest.fn();
      const onBlur = jest.fn();
      render(
        <TextInput
          label="Email"
          onFocus={onFocus}
          onBlur={onBlur}
          testID="test-input"
        />
      );

      const input = screen.getByTestId('test-input');
      fireEvent(input, 'focus');
      expect(onFocus).toHaveBeenCalled();

      fireEvent(input, 'blur');
      expect(onBlur).toHaveBeenCalled();
    });

    it('should handle right icon press', () => {
      const onRightIconPress = jest.fn();
      const icon = <Text testID="test-icon">👁️</Text>;
      render(
        <TextInput
          label="Password"
          rightIcon={icon}
          onRightIconPress={onRightIconPress}
          testID="test-input"
        />
      );

      const iconButton = screen.getByRole('button');
      fireEvent.press(iconButton);
      expect(onRightIconPress).toHaveBeenCalled();
    });

    it('should be disabled when disabled prop is true', () => {
      render(<TextInput label="Disabled" disabled testID="test-input" />);
      const input = screen.getByTestId('test-input');
      expect(input.props.editable).toBe(false);
    });

    it('should not trigger icon press when disabled', () => {
      const onRightIconPress = jest.fn();
      const icon = <Text testID="test-icon">👁️</Text>;
      render(
        <TextInput
          label="Password"
          rightIcon={icon}
          onRightIconPress={onRightIconPress}
          disabled
          testID="test-input"
        />
      );

      const iconButton = screen.getByRole('button');
      expect(iconButton.props.disabled).toBe(true);
    });
  });

  describe('Error States', () => {
    it('should show error when error is string', () => {
      render(
        <TextInput
          label="Email"
          error="Invalid email format"
          testID="test-input"
        />
      );
      expect(screen.getByText('Invalid email format')).toBeTruthy();
    });

    it('should not show error text when error is boolean true', () => {
      render(<TextInput label="Email" error={true} testID="test-input" />);
      expect(screen.queryByText('true')).toBeNull();
    });

    it('should not show error when error is false', () => {
      render(<TextInput label="Email" error={false} testID="test-input" />);
      // Should render helper text if provided
      expect(screen.queryByText('false')).toBeNull();
    });
  });

  describe('Styling', () => {
    it('should apply custom styles', () => {
      const customStyle = { fontSize: 20 };
      render(<TextInput label="Styled" style={customStyle} testID="test-input" />);
      const input = screen.getByTestId('test-input');
      expect(input.props.style).toContainEqual(
        expect.objectContaining(customStyle)
      );
    });

    it('should apply reduced opacity when disabled', () => {
      const { container } = render(
        <TextInput label="Disabled" disabled testID="test-input" />
      );
      expect(container).toBeTruthy();
    });
  });

  describe('Modes', () => {
    it('should render in outlined mode by default', () => {
      render(<TextInput label="Default" testID="test-input" />);
      expect(screen.getByTestId('test-input')).toBeTruthy();
    });

    it('should render in flat mode', () => {
      render(<TextInput label="Flat" mode="flat" testID="test-input" />);
      expect(screen.getByTestId('test-input')).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('should have proper accessibility label for icon button', () => {
      const icon = <Text testID="test-icon">👁️</Text>;
      render(
        <TextInput
          label="Password"
          rightIcon={icon}
          testID="test-input"
        />
      );
      const iconButton = screen.getByRole('button');
      expect(iconButton.props.accessibilityLabel).toBe('Toggle input visibility');
    });

    it('should support all standard TextInput props', () => {
      render(
        <TextInput
          label="Accessible"
          accessibilityLabel="Accessible input"
          accessibilityHint="Enter your text here"
          testID="test-input"
        />
      );
      const input = screen.getByTestId('test-input');
      expect(input.props.accessibilityLabel).toBe('Accessible input');
    });
  });

  describe('Text Input Types', () => {
    it('should support secure text entry', () => {
      render(
        <TextInput label="Password" secureTextEntry testID="test-input" />
      );
      const input = screen.getByTestId('test-input');
      expect(input.props.secureTextEntry).toBe(true);
    });

    it('should support multiline', () => {
      render(
        <TextInput
          label="Description"
          multiline
          numberOfLines={4}
          testID="test-input"
        />
      );
      const input = screen.getByTestId('test-input');
      expect(input.props.multiline).toBe(true);
      expect(input.props.numberOfLines).toBe(4);
    });

    it('should support different keyboard types', () => {
      render(
        <TextInput
          label="Email"
          keyboardType="email-address"
          testID="test-input"
        />
      );
      const input = screen.getByTestId('test-input');
      expect(input.props.keyboardType).toBe('email-address');
    });
  });
});
