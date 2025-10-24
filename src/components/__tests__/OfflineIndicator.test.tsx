/**
 * OfflineIndicator Component Tests
 * Tests for the OfflineIndicator component including network state handling and animations
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { Animated } from 'react-native';
import OfflineIndicator from '../OfflineIndicator';
import * as useNetworkHook from '../../hooks/useNetwork';

// Mock the useNetwork hook
jest.mock('../../hooks/useNetwork');

// Mock Animated.timing
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

describe('OfflineIndicator', () => {
  const mockUseNetwork = useNetworkHook.useNetwork as jest.MockedFunction<
    typeof useNetworkHook.useNetwork
  >;

  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
    
    // Mock Animated.timing to prevent animation warnings
    jest.spyOn(Animated, 'timing').mockImplementation(() => ({
      start: jest.fn(),
      stop: jest.fn(),
      reset: jest.fn(),
    } as any));
  });

  describe('Rendering', () => {
    it('should not render when online', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: true,
        isOffline: false,
        status: {
          isConnected: true,
          type: 'wifi',
          isInternetReachable: true,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { queryByText } = render(<OfflineIndicator />);
      expect(queryByText('No internet connection')).toBeNull();
    });

    it('should render when offline', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { getByText } = render(<OfflineIndicator />);
      expect(getByText('No internet connection')).toBeTruthy();
    });

    it('should display default message', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { getByText } = render(<OfflineIndicator />);
      expect(getByText('No internet connection')).toBeTruthy();
    });

    it('should display custom message', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { getByText } = render(
        <OfflineIndicator message="You are offline" />
      );
      expect(getByText('You are offline')).toBeTruthy();
    });

    it('should render at top by default', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { UNSAFE_getByType } = render(<OfflineIndicator />);
      const animatedView = UNSAFE_getByType(Animated.View);
      
      // Check if top position style is applied
      expect(animatedView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ top: 0 }),
        ])
      );
    });

    it('should render at bottom when position is bottom', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { UNSAFE_getByType } = render(
        <OfflineIndicator position="bottom" />
      );
      const animatedView = UNSAFE_getByType(Animated.View);
      
      // Check if bottom position style is applied
      expect(animatedView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ bottom: 0 }),
        ])
      );
    });
  });

  describe('Styling', () => {
    beforeEach(() => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });
    });

    it('should use default background color', () => {
      const { UNSAFE_getByType } = render(<OfflineIndicator />);
      const animatedView = UNSAFE_getByType(Animated.View);
      
      expect(animatedView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#f44336' }),
        ])
      );
    });

    it('should use custom background color', () => {
      const { UNSAFE_getByType } = render(
        <OfflineIndicator backgroundColor="#FF5722" />
      );
      const animatedView = UNSAFE_getByType(Animated.View);
      
      expect(animatedView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#FF5722' }),
        ])
      );
    });

    it('should use default text color', () => {
      const { getByText } = render(<OfflineIndicator />);
      const text = getByText('No internet connection');
      
      expect(text.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ color: '#ffffff' }),
        ])
      );
    });

    it('should use custom text color', () => {
      const { getByText } = render(
        <OfflineIndicator textColor="#000000" />
      );
      const text = getByText('No internet connection');
      
      expect(text.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ color: '#000000' }),
        ])
      );
    });
  });

  describe('Network State Changes', () => {
    it('should hide when going from offline to online', () => {
      // Start offline
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { rerender, queryByText } = render(<OfflineIndicator />);
      expect(queryByText('No internet connection')).toBeTruthy();

      // Go online
      mockUseNetwork.mockReturnValue({
        isOnline: true,
        isOffline: false,
        status: {
          isConnected: true,
          type: 'wifi',
          isInternetReachable: true,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      rerender(<OfflineIndicator />);
      expect(queryByText('No internet connection')).toBeNull();
    });

    it('should show when going from online to offline', () => {
      // Start online
      mockUseNetwork.mockReturnValue({
        isOnline: true,
        isOffline: false,
        status: {
          isConnected: true,
          type: 'wifi',
          isInternetReachable: true,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { rerender, queryByText } = render(<OfflineIndicator />);
      expect(queryByText('No internet connection')).toBeNull();

      // Go offline
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      rerender(<OfflineIndicator />);
      expect(queryByText('No internet connection')).toBeTruthy();
    });
  });

  describe('Animation', () => {
    it('should trigger slide animation when offline', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      render(<OfflineIndicator />);
      
      expect(Animated.timing).toHaveBeenCalled();
    });

    it('should animate slide in when going offline', () => {
      // Start online
      mockUseNetwork.mockReturnValue({
        isOnline: true,
        isOffline: false,
        status: {
          isConnected: true,
          type: 'wifi',
          isInternetReachable: true,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { rerender } = render(<OfflineIndicator />);
      
      // Clear previous animation calls
      (Animated.timing as jest.Mock).mockClear();

      // Go offline
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      rerender(<OfflineIndicator />);
      
      expect(Animated.timing).toHaveBeenCalled();
    });
  });

  describe('Props Combinations', () => {
    beforeEach(() => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });
    });

    it('should work with all custom props', () => {
      const { getByText, UNSAFE_getByType } = render(
        <OfflineIndicator
          position="bottom"
          backgroundColor="#2196F3"
          textColor="#FFFFFF"
          message="Network unavailable"
        />
      );

      expect(getByText('Network unavailable')).toBeTruthy();
      
      const animatedView = UNSAFE_getByType(Animated.View);
      expect(animatedView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#2196F3' }),
          expect.objectContaining({ bottom: 0 }),
        ])
      );
    });

    it('should handle warning colors', () => {
      const { UNSAFE_getByType } = render(
        <OfflineIndicator backgroundColor="#FFC107" textColor="#000000" />
      );
      
      const animatedView = UNSAFE_getByType(Animated.View);
      expect(animatedView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#FFC107' }),
        ])
      );
    });

    it('should handle info colors', () => {
      const { UNSAFE_getByType } = render(
        <OfflineIndicator backgroundColor="#2196F3" />
      );
      
      const animatedView = UNSAFE_getByType(Animated.View);
      expect(animatedView.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ backgroundColor: '#2196F3' }),
        ])
      );
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty message', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { getByText } = render(<OfflineIndicator message="" />);
      expect(getByText('')).toBeTruthy();
    });

    it('should handle very long message', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const longMessage = 'A'.repeat(200);
      const { getByText } = render(<OfflineIndicator message={longMessage} />);
      expect(getByText(longMessage)).toBeTruthy();
    });

    it('should handle special characters in message', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { getByText } = render(
        <OfflineIndicator message="⚠️ No connection! 🌐❌" />
      );
      expect(getByText('⚠️ No connection! 🌐❌')).toBeTruthy();
    });
  });

  describe('Use Cases', () => {
    it('should work for API failure notification', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { getByText } = render(
        <OfflineIndicator message="Cannot reach server. Please check your connection." />
      );
      
      expect(getByText('Cannot reach server. Please check your connection.')).toBeTruthy();
    });

    it('should work for temporary connection loss', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { getByText } = render(
        <OfflineIndicator message="Connection lost. Retrying..." />
      );
      
      expect(getByText('Connection lost. Retrying...')).toBeTruthy();
    });

    it('should work for download failure', () => {
      mockUseNetwork.mockReturnValue({
        isOnline: false,
        isOffline: true,
        status: {
          isConnected: false,
          type: 'none',
          isInternetReachable: false,
        },
        queueRequest: jest.fn(),
        getQueueStats: jest.fn(),
        clearQueue: jest.fn(),
      });

      const { getByText } = render(
        <OfflineIndicator 
          message="Unable to download data. Check internet connection."
          backgroundColor="#FF9800"
        />
      );
      
      expect(getByText('Unable to download data. Check internet connection.')).toBeTruthy();
    });
  });
});
