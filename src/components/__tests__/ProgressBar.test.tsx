/**
 * ProgressBar Component Tests
 * Tests for the ProgressBar component including progress values, colors, and styling
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { useColorScheme } from 'react-native';
import ProgressBar from '../ProgressBar';

// Mock useColorScheme
jest.mock('react-native/Libraries/Utilities/useColorScheme');

describe('ProgressBar', () => {
  const mockUseColorScheme = useColorScheme as jest.MockedFunction<typeof useColorScheme>;

  beforeEach(() => {
    // Default to light mode
    mockUseColorScheme.mockReturnValue('light');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render correctly', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0.5} />);
      const views = UNSAFE_getAllByType('View');
      expect(views.length).toBeGreaterThan(0);
    });

    it('should render with 0% progress', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1]; // Second view is the fill
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '0%' }),
        ])
      );
    });

    it('should render with 50% progress', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0.5} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '50%' }),
        ])
      );
    });

    it('should render with 100% progress', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={1} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '100%' }),
        ])
      );
    });
  });

  describe('Progress Clamping', () => {
    it('should clamp negative progress to 0%', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={-0.5} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '0%' }),
        ])
      );
    });

    it('should clamp progress greater than 1 to 100%', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={1.5} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '100%' }),
        ])
      );
    });

    it('should handle very large progress values', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={999} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '100%' }),
        ])
      );
    });

    it('should handle very small negative progress values', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={-999} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '0%' }),
        ])
      );
    });
  });

  describe('Color Customization', () => {
    it('should use default color when not specified', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0.5} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#007AFF' }),
        ])
      );
    });

    it('should use custom color', () => {
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={0.5} color="#FF0000" />
      );
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#FF0000' }),
        ])
      );
    });

    it('should support hex color codes', () => {
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={0.75} color="#34C759" />
      );
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#34C759' }),
        ])
      );
    });

    it('should support rgba colors', () => {
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={0.3} color="rgba(255, 0, 0, 0.5)" />
      );
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: 'rgba(255, 0, 0, 0.5)' }),
        ])
      );
    });

    it('should support named colors', () => {
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={0.8} color="green" />
      );
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: 'green' }),
        ])
      );
    });
  });

  describe('Dark Mode Support', () => {
    it('should use light background in light mode', () => {
      mockUseColorScheme.mockReturnValue('light');
      
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0.5} />);
      const views = UNSAFE_getAllByType('View');
      const containerView = views[0];
      
      expect(containerView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#E5E5EA' }),
        ])
      );
    });

    it('should use dark background in dark mode', () => {
      mockUseColorScheme.mockReturnValue('dark');
      
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0.5} />);
      const views = UNSAFE_getAllByType('View');
      const containerView = views[0];
      
      expect(containerView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#38383A' }),
        ])
      );
    });
  });

  describe('Custom Styling', () => {
    it('should support custom style prop', () => {
      const customStyle = { height: 10, borderRadius: 5 };
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={0.5} style={customStyle} />
      );
      const views = UNSAFE_getAllByType('View');
      const containerView = views[0];
      
      expect(containerView.props.style).toEqual(
        expect.arrayContaining([expect.objectContaining(customStyle)])
      );
    });

    it('should support multiple custom styles', () => {
      const customStyle = { 
        height: 12, 
        borderRadius: 6,
        marginVertical: 10,
      };
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={0.5} style={customStyle} />
      );
      const views = UNSAFE_getAllByType('View');
      const containerView = views[0];
      
      expect(containerView.props.style).toEqual(
        expect.arrayContaining([expect.objectContaining(customStyle)])
      );
    });
  });

  describe('Progress Values', () => {
    it('should render 10% progress', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0.1} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '10%' }),
        ])
      );
    });

    it('should render 25% progress', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0.25} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '25%' }),
        ])
      );
    });

    it('should render 75% progress', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0.75} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '75%' }),
        ])
      );
    });

    it('should render 90% progress', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0.9} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '90%' }),
        ])
      );
    });

    it('should handle decimal progress values accurately', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0.333} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '33.3%' }),
        ])
      );
    });

    it('should handle very precise decimal values', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0.12345} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '12.345%' }),
        ])
      );
    });
  });

  describe('Use Cases', () => {
    it('should work for file download progress', () => {
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={0.65} color="#34C759" />
      );
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '65%' }),
          expect.objectContaining({ backgroundColor: '#34C759' }),
        ])
      );
    });

    it('should work for task completion indicator', () => {
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={0.45} color="#007AFF" />
      );
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '45%' }),
        ])
      );
    });

    it('should work for Pokemon HP bar (low health)', () => {
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={0.15} color="#FF3B30" />
      );
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '15%' }),
          expect.objectContaining({ backgroundColor: '#FF3B30' }),
        ])
      );
    });

    it('should work for Pokemon HP bar (medium health)', () => {
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={0.5} color="#FF9500" />
      );
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '50%' }),
          expect.objectContaining({ backgroundColor: '#FF9500' }),
        ])
      );
    });

    it('should work for Pokemon HP bar (full health)', () => {
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={1} color="#34C759" />
      );
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '100%' }),
          expect.objectContaining({ backgroundColor: '#34C759' }),
        ])
      );
    });

    it('should work for loading spinner alternative', () => {
      const { UNSAFE_getAllByType } = render(
        <ProgressBar progress={0.3} color="#007AFF" />
      );
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '30%' }),
        ])
      );
    });
  });

  describe('Edge Cases', () => {
    it('should handle progress of exactly 0', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={0} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '0%' }),
        ])
      );
    });

    it('should handle progress of exactly 1', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={1} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '100%' }),
        ])
      );
    });

    it('should handle NaN progress', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={NaN} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      // NaN comparison always fails, so it should clamp to 0
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '0%' }),
        ])
      );
    });

    it('should handle Infinity progress', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={Infinity} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '100%' }),
        ])
      );
    });

    it('should handle negative Infinity progress', () => {
      const { UNSAFE_getAllByType } = render(<ProgressBar progress={-Infinity} />);
      const views = UNSAFE_getAllByType('View');
      const fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '0%' }),
        ])
      );
    });

    it('should update when progress changes', () => {
      const { UNSAFE_getAllByType, rerender } = render(
        <ProgressBar progress={0.3} />
      );
      let views = UNSAFE_getAllByType('View');
      let fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '30%' }),
        ])
      );

      rerender(<ProgressBar progress={0.7} />);
      
      views = UNSAFE_getAllByType('View');
      fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ width: '70%' }),
        ])
      );
    });

    it('should update when color changes', () => {
      const { UNSAFE_getAllByType, rerender } = render(
        <ProgressBar progress={0.5} color="#FF0000" />
      );
      let views = UNSAFE_getAllByType('View');
      let fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#FF0000' }),
        ])
      );

      rerender(<ProgressBar progress={0.5} color="#00FF00" />);
      
      views = UNSAFE_getAllByType('View');
      fillView = views[1];
      
      expect(fillView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#00FF00' }),
        ])
      );
    });
  });
});
