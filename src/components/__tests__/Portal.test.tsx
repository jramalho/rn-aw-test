import React from 'react';
import { render } from '@testing-library/react-native';
import { View, Text } from 'react-native';
import Portal from '../Portal';

describe('Portal Component', () => {
  describe('Rendering', () => {
    it('renders children correctly', () => {
      const { getByText } = render(
        <Portal>
          <Text>Portal Content</Text>
        </Portal>
      );
      
      expect(getByText('Portal Content')).toBeTruthy();
    });

    it('renders multiple children', () => {
      const { getByText } = render(
        <Portal>
          <Text>First Child</Text>
          <Text>Second Child</Text>
        </Portal>
      );
      
      expect(getByText('First Child')).toBeTruthy();
      expect(getByText('Second Child')).toBeTruthy();
    });

    it('renders nested components', () => {
      const { getByText } = render(
        <Portal>
          <View>
            <Text>Nested Content</Text>
          </View>
        </Portal>
      );
      
      expect(getByText('Nested Content')).toBeTruthy();
    });

    it('renders with no children', () => {
      const { root } = render(<Portal>{null}</Portal>);
      expect(root).toBeTruthy();
    });

    it('renders empty children gracefully', () => {
      const { root } = render(<Portal>{undefined}</Portal>);
      expect(root).toBeTruthy();
    });
  });

  describe('Children Types', () => {
    it('renders string children', () => {
      const { getByText } = render(<Portal>Text String</Portal>);
      expect(getByText('Text String')).toBeTruthy();
    });

    it('renders number children', () => {
      const { getByText } = render(<Portal>{42}</Portal>);
      expect(getByText('42')).toBeTruthy();
    });

    it('renders component children', () => {
      const CustomComponent = () => <Text>Custom Component</Text>;
      const { getByText } = render(
        <Portal>
          <CustomComponent />
        </Portal>
      );
      
      expect(getByText('Custom Component')).toBeTruthy();
    });

    it('renders array of children', () => {
      const children = [
        <Text key="1">Item 1</Text>,
        <Text key="2">Item 2</Text>,
        <Text key="3">Item 3</Text>,
      ];
      
      const { getByText } = render(<Portal>{children}</Portal>);
      
      expect(getByText('Item 1')).toBeTruthy();
      expect(getByText('Item 2')).toBeTruthy();
      expect(getByText('Item 3')).toBeTruthy();
    });

    it('renders conditional children', () => {
      const showContent = true;
      const { getByText, queryByText } = render(
        <Portal>
          {showContent && <Text>Conditional Content</Text>}
        </Portal>
      );
      
      expect(getByText('Conditional Content')).toBeTruthy();
      
      const { queryByText: queryByText2 } = render(
        <Portal>
          {!showContent && <Text>Hidden Content</Text>}
        </Portal>
      );
      
      expect(queryByText2('Hidden Content')).toBeNull();
    });

    it('renders fragment children', () => {
      const { getByText } = render(
        <Portal>
          <>
            <Text>Fragment Child 1</Text>
            <Text>Fragment Child 2</Text>
          </>
        </Portal>
      );
      
      expect(getByText('Fragment Child 1')).toBeTruthy();
      expect(getByText('Fragment Child 2')).toBeTruthy();
    });
  });

  describe('Complex Children', () => {
    it('renders deeply nested components', () => {
      const { getByText } = render(
        <Portal>
          <View>
            <View>
              <View>
                <Text>Deeply Nested</Text>
              </View>
            </View>
          </View>
        </Portal>
      );
      
      expect(getByText('Deeply Nested')).toBeTruthy();
    });

    it('renders components with props', () => {
      const ComponentWithProps: React.FC<{ message: string }> = ({
        message,
      }) => <Text>{message}</Text>;
      
      const { getByText } = render(
        <Portal>
          <ComponentWithProps message="Props Message" />
        </Portal>
      );
      
      expect(getByText('Props Message')).toBeTruthy();
    });

    it('renders components with state', () => {
      const StatefulComponent = () => {
        const [count] = React.useState(5);
        return <Text>Count: {count}</Text>;
      };
      
      const { getByText } = render(
        <Portal>
          <StatefulComponent />
        </Portal>
      );
      
      expect(getByText('Count: 5')).toBeTruthy();
    });

    it('renders components with hooks', () => {
      const ComponentWithHooks = () => {
        const value = React.useMemo(() => 'Memoized Value', []);
        return <Text>{value}</Text>;
      };
      
      const { getByText } = render(
        <Portal>
          <ComponentWithHooks />
        </Portal>
      );
      
      expect(getByText('Memoized Value')).toBeTruthy();
    });
  });

  describe('Use Cases', () => {
    it('works for modal overlay rendering', () => {
      const ModalContent = () => (
        <View testID="modal-overlay">
          <Text>Modal Content</Text>
        </View>
      );
      
      const { getByTestID, getByText } = render(
        <Portal>
          <ModalContent />
        </Portal>
      );
      
      expect(getByTestID('modal-overlay')).toBeTruthy();
      expect(getByText('Modal Content')).toBeTruthy();
    });

    it('works for tooltip rendering', () => {
      const Tooltip = () => (
        <View testID="tooltip">
          <Text>Tooltip Text</Text>
        </View>
      );
      
      const { getByTestID, getByText } = render(
        <Portal>
          <Tooltip />
        </Portal>
      );
      
      expect(getByTestID('tooltip')).toBeTruthy();
      expect(getByText('Tooltip Text')).toBeTruthy();
    });

    it('works for dropdown menu rendering', () => {
      const DropdownMenu = () => (
        <View testID="dropdown">
          <Text>Menu Item 1</Text>
          <Text>Menu Item 2</Text>
        </View>
      );
      
      const { getByTestID, getByText } = render(
        <Portal>
          <DropdownMenu />
        </Portal>
      );
      
      expect(getByTestID('dropdown')).toBeTruthy();
      expect(getByText('Menu Item 1')).toBeTruthy();
      expect(getByText('Menu Item 2')).toBeTruthy();
    });

    it('works for snackbar/toast rendering', () => {
      const Snackbar = () => (
        <View testID="snackbar">
          <Text>Toast Message</Text>
        </View>
      );
      
      const { getByTestID, getByText } = render(
        <Portal>
          <Snackbar />
        </Portal>
      );
      
      expect(getByTestID('snackbar')).toBeTruthy();
      expect(getByText('Toast Message')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('handles null children', () => {
      const { root } = render(<Portal>{null}</Portal>);
      expect(root).toBeTruthy();
    });

    it('handles undefined children', () => {
      const { root } = render(<Portal>{undefined}</Portal>);
      expect(root).toBeTruthy();
    });

    it('handles false boolean children', () => {
      const { root } = render(<Portal>{false as any}</Portal>);
      expect(root).toBeTruthy();
    });

    it('handles empty string children', () => {
      const { queryByText } = render(<Portal>{''}</Portal>);
      // Empty string should not render visible text
      expect(queryByText('')).toBeFalsy();
    });

    it('handles mixed valid and invalid children', () => {
      const { getByText } = render(
        <Portal>
          {null}
          <Text>Valid Child</Text>
          {undefined}
        </Portal>
      );
      
      expect(getByText('Valid Child')).toBeTruthy();
    });
  });

  describe('Performance', () => {
    it('renders large number of children efficiently', () => {
      const children = Array.from({ length: 100 }, (_, i) => (
        <Text key={i}>Item {i}</Text>
      ));
      
      const { getByText } = render(<Portal>{children}</Portal>);
      
      expect(getByText('Item 0')).toBeTruthy();
      expect(getByText('Item 50')).toBeTruthy();
      expect(getByText('Item 99')).toBeTruthy();
    });

    it('re-renders efficiently when children change', () => {
      const { rerender, getByText, queryByText } = render(
        <Portal>
          <Text>Initial Content</Text>
        </Portal>
      );
      
      expect(getByText('Initial Content')).toBeTruthy();
      
      rerender(
        <Portal>
          <Text>Updated Content</Text>
        </Portal>
      );
      
      expect(queryByText('Initial Content')).toBeNull();
      expect(getByText('Updated Content')).toBeTruthy();
    });
  });
});
