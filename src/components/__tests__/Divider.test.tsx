import React from 'react';
import { render } from '@testing-library/react-native';
import { useColorScheme } from 'react-native';
import Divider from '../Divider';

// Mock useColorScheme
jest.mock('react-native/Libraries/Utilities/useColorScheme');
const mockUseColorScheme = useColorScheme as jest.MockedFunction<
  typeof useColorScheme
>;

describe('Divider Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders correctly', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { root } = render(<Divider />);
      expect(root).toBeTruthy();
    });

    it('renders with light mode background color', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { getByTestId } = render(<Divider testID="divider" />);
      
      const divider = getByTestId('divider');
      expect(divider.props.style).toContainEqual(
        expect.objectContaining({ backgroundColor: '#C6C6C8' })
      );
    });

    it('renders with dark mode background color', () => {
      mockUseColorScheme.mockReturnValue('dark');
      const { getByTestId } = render(<Divider testID="divider" />);
      
      const divider = getByTestId('divider');
      expect(divider.props.style).toContainEqual(
        expect.objectContaining({ backgroundColor: '#38383A' })
      );
    });

    it('applies custom style prop', () => {
      mockUseColorScheme.mockReturnValue('light');
      const customStyle = { marginVertical: 20, height: 2 };
      const { getByTestId } = render(
        <Divider testID="divider" style={customStyle} />
      );
      
      const divider = getByTestId('divider');
      expect(divider.props.style).toContainEqual(
        expect.objectContaining(customStyle)
      );
    });
  });

  describe('Dark Mode Adaptation', () => {
    it('updates background color when switching from light to dark mode', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { rerender, getByTestId } = render(<Divider testID="divider" />);
      
      let divider = getByTestId('divider');
      expect(divider.props.style).toContainEqual(
        expect.objectContaining({ backgroundColor: '#C6C6C8' })
      );

      mockUseColorScheme.mockReturnValue('dark');
      rerender(<Divider testID="divider" />);
      
      divider = getByTestId('divider');
      expect(divider.props.style).toContainEqual(
        expect.objectContaining({ backgroundColor: '#38383A' })
      );
    });

    it('updates background color when switching from dark to light mode', () => {
      mockUseColorScheme.mockReturnValue('dark');
      const { rerender, getByTestId } = render(<Divider testID="divider" />);
      
      let divider = getByTestId('divider');
      expect(divider.props.style).toContainEqual(
        expect.objectContaining({ backgroundColor: '#38383A' })
      );

      mockUseColorScheme.mockReturnValue('light');
      rerender(<Divider testID="divider" />);
      
      divider = getByTestId('divider');
      expect(divider.props.style).toContainEqual(
        expect.objectContaining({ backgroundColor: '#C6C6C8' })
      );
    });
  });

  describe('Edge Cases', () => {
    it('handles null colorScheme gracefully', () => {
      mockUseColorScheme.mockReturnValue(null);
      const { getByTestId } = render(<Divider testID="divider" />);
      
      const divider = getByTestId('divider');
      // Should default to light mode color
      expect(divider.props.style).toContainEqual(
        expect.objectContaining({ backgroundColor: '#C6C6C8' })
      );
    });

    it('handles undefined colorScheme gracefully', () => {
      mockUseColorScheme.mockReturnValue(undefined as any);
      const { getByTestId } = render(<Divider testID="divider" />);
      
      const divider = getByTestId('divider');
      // Should default to light mode color
      expect(divider.props.style).toContainEqual(
        expect.objectContaining({ backgroundColor: '#C6C6C8' })
      );
    });
  });

  describe('Use Cases', () => {
    it('works as section separator', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { getByTestId } = render(
        <Divider testID="section-divider" style={{ marginVertical: 16 }} />
      );
      
      expect(getByTestId('section-divider')).toBeTruthy();
    });

    it('works as list item separator', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { getByTestId } = render(
        <Divider testID="list-divider" style={{ marginLeft: 16 }} />
      );
      
      expect(getByTestId('list-divider')).toBeTruthy();
    });

    it('works with custom height', () => {
      mockUseColorScheme.mockReturnValue('light');
      const { getByTestId } = render(
        <Divider testID="thick-divider" style={{ height: 3 }} />
      );
      
      const divider = getByTestId('thick-divider');
      expect(divider.props.style).toContainEqual(
        expect.objectContaining({ height: 3 })
      );
    });
  });
});
