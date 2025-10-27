import React from 'react';
import { render } from '@testing-library/react-native';
import { Text } from 'react-native';
import AnimatedCard from '../AnimatedCard';

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

// Mock the useFadeSlideIn hook
jest.mock('../../hooks/useAnimations', () => ({
  useFadeSlideIn: jest.fn(() => ({
    opacity: 1,
    transform: [{ translateY: 0 }],
  })),
}));

// Silence the warning: Animated: `useNativeDriver` is not supported
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

describe('AnimatedCard Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders correctly with children', () => {
      const { getByText } = render(
        <AnimatedCard>
          <Text>Card Content</Text>
        </AnimatedCard>
      );
      
      expect(getByText('Card Content')).toBeTruthy();
    });

    it('renders without children', () => {
      const { root } = render(<AnimatedCard />);
      expect(root).toBeTruthy();
    });

    it('renders with empty children', () => {
      const { root } = render(<AnimatedCard>{null}</AnimatedCard>);
      expect(root).toBeTruthy();
    });

    it('renders multiple children', () => {
      const { getByText } = render(
        <AnimatedCard>
          <Text>First Child</Text>
          <Text>Second Child</Text>
        </AnimatedCard>
      );
      
      expect(getByText('First Child')).toBeTruthy();
      expect(getByText('Second Child')).toBeTruthy();
    });

    it('renders nested components', () => {
      const { getByText } = render(
        <AnimatedCard>
          <Text>Parent</Text>
          <Text>Child</Text>
        </AnimatedCard>
      );
      
      expect(getByText('Parent')).toBeTruthy();
      expect(getByText('Child')).toBeTruthy();
    });
  });

  describe('Animation Props', () => {
    it('uses default delay of 0', () => {
      const { useFadeSlideIn } = require('../../hooks/useAnimations');
      
      render(
        <AnimatedCard>
          <Text>Content</Text>
        </AnimatedCard>
      );
      
      expect(useFadeSlideIn).toHaveBeenCalledWith(400, 0);
    });

    it('uses default duration of 400ms', () => {
      const { useFadeSlideIn } = require('../../hooks/useAnimations');
      
      render(
        <AnimatedCard>
          <Text>Content</Text>
        </AnimatedCard>
      );
      
      expect(useFadeSlideIn).toHaveBeenCalledWith(400, 0);
    });

    it('accepts custom delay prop', () => {
      const { useFadeSlideIn } = require('../../hooks/useAnimations');
      
      render(
        <AnimatedCard delay={200}>
          <Text>Delayed Content</Text>
        </AnimatedCard>
      );
      
      expect(useFadeSlideIn).toHaveBeenCalledWith(400, 200);
    });

    it('accepts custom duration prop', () => {
      const { useFadeSlideIn } = require('../../hooks/useAnimations');
      
      render(
        <AnimatedCard duration={600}>
          <Text>Custom Duration</Text>
        </AnimatedCard>
      );
      
      expect(useFadeSlideIn).toHaveBeenCalledWith(600, 0);
    });

    it('accepts both custom delay and duration', () => {
      const { useFadeSlideIn } = require('../../hooks/useAnimations');
      
      render(
        <AnimatedCard delay={300} duration={800}>
          <Text>Custom Animation</Text>
        </AnimatedCard>
      );
      
      expect(useFadeSlideIn).toHaveBeenCalledWith(800, 300);
    });
  });

  describe('Style Props', () => {
    it('applies custom style to card', () => {
      const customStyle = { padding: 20, margin: 10 };
      
      const { getByTestID } = render(
        <AnimatedCard style={customStyle}>
          <Text testID="card-content">Styled Card</Text>
        </AnimatedCard>
      );
      
      expect(getByTestID('card-content')).toBeTruthy();
    });

    it('passes style prop to Card component', () => {
      const customStyle = { backgroundColor: '#F0F0F0', borderRadius: 12 };
      
      const { getByText } = render(
        <AnimatedCard style={customStyle}>
          <Text>Styled Content</Text>
        </AnimatedCard>
      );
      
      expect(getByText('Styled Content')).toBeTruthy();
    });

    it('handles undefined style prop', () => {
      const { getByText } = render(
        <AnimatedCard style={undefined}>
          <Text>No Style</Text>
        </AnimatedCard>
      );
      
      expect(getByText('No Style')).toBeTruthy();
    });
  });

  describe('Children Types', () => {
    it('renders string children', () => {
      const { getByText } = render(
        <AnimatedCard>
          <Text>String Child</Text>
        </AnimatedCard>
      );
      
      expect(getByText('String Child')).toBeTruthy();
    });

    it('renders number children', () => {
      const { getByText } = render(
        <AnimatedCard>
          <Text>{42}</Text>
        </AnimatedCard>
      );
      
      expect(getByText('42')).toBeTruthy();
    });

    it('renders component children', () => {
      const CustomComponent = () => <Text>Custom Component</Text>;
      
      const { getByText } = render(
        <AnimatedCard>
          <CustomComponent />
        </AnimatedCard>
      );
      
      expect(getByText('Custom Component')).toBeTruthy();
    });

    it('renders array of children', () => {
      const children = [
        <Text key="1">Item 1</Text>,
        <Text key="2">Item 2</Text>,
        <Text key="3">Item 3</Text>,
      ];
      
      const { getByText } = render(<AnimatedCard>{children}</AnimatedCard>);
      
      expect(getByText('Item 1')).toBeTruthy();
      expect(getByText('Item 2')).toBeTruthy();
      expect(getByText('Item 3')).toBeTruthy();
    });

    it('renders conditional children', () => {
      const showContent = true;
      
      const { getByText, queryByText } = render(
        <AnimatedCard>
          {showContent && <Text>Conditional Content</Text>}
        </AnimatedCard>
      );
      
      expect(getByText('Conditional Content')).toBeTruthy();
      
      const { queryByText: queryByText2 } = render(
        <AnimatedCard>
          {!showContent && <Text>Hidden Content</Text>}
        </AnimatedCard>
      );
      
      expect(queryByText2('Hidden Content')).toBeNull();
    });

    it('renders fragment children', () => {
      const { getByText } = render(
        <AnimatedCard>
          <>
            <Text>Fragment Child 1</Text>
            <Text>Fragment Child 2</Text>
          </>
        </AnimatedCard>
      );
      
      expect(getByText('Fragment Child 1')).toBeTruthy();
      expect(getByText('Fragment Child 2')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('handles null children', () => {
      const { root } = render(<AnimatedCard>{null}</AnimatedCard>);
      expect(root).toBeTruthy();
    });

    it('handles undefined children', () => {
      const { root } = render(<AnimatedCard>{undefined}</AnimatedCard>);
      expect(root).toBeTruthy();
    });

    it('handles false boolean children', () => {
      const { root } = render(<AnimatedCard>{false as any}</AnimatedCard>);
      expect(root).toBeTruthy();
    });

    it('handles empty string children', () => {
      const { root } = render(
        <AnimatedCard>
          <Text>{''}</Text>
        </AnimatedCard>
      );
      expect(root).toBeTruthy();
    });

    it('handles zero delay', () => {
      const { useFadeSlideIn } = require('../../hooks/useAnimations');
      
      render(
        <AnimatedCard delay={0}>
          <Text>Zero Delay</Text>
        </AnimatedCard>
      );
      
      expect(useFadeSlideIn).toHaveBeenCalledWith(400, 0);
    });

    it('handles zero duration', () => {
      const { useFadeSlideIn } = require('../../hooks/useAnimations');
      
      render(
        <AnimatedCard duration={0}>
          <Text>Zero Duration</Text>
        </AnimatedCard>
      );
      
      expect(useFadeSlideIn).toHaveBeenCalledWith(0, 0);
    });

    it('handles large delay values', () => {
      const { useFadeSlideIn } = require('../../hooks/useAnimations');
      
      render(
        <AnimatedCard delay={5000}>
          <Text>Long Delay</Text>
        </AnimatedCard>
      );
      
      expect(useFadeSlideIn).toHaveBeenCalledWith(400, 5000);
    });

    it('handles large duration values', () => {
      const { useFadeSlideIn } = require('../../hooks/useAnimations');
      
      render(
        <AnimatedCard duration={3000}>
          <Text>Long Duration</Text>
        </AnimatedCard>
      );
      
      expect(useFadeSlideIn).toHaveBeenCalledWith(3000, 0);
    });
  });

  describe('Use Cases', () => {
    it('works as content card with entrance animation', () => {
      const { getByText } = render(
        <AnimatedCard>
          <Text>Article Title</Text>
          <Text>Article content goes here...</Text>
        </AnimatedCard>
      );
      
      expect(getByText('Article Title')).toBeTruthy();
      expect(getByText('Article content goes here...')).toBeTruthy();
    });

    it('works in list with staggered animations', () => {
      const { getByText } = render(
        <>
          <AnimatedCard delay={0}>
            <Text>Card 1</Text>
          </AnimatedCard>
          <AnimatedCard delay={100}>
            <Text>Card 2</Text>
          </AnimatedCard>
          <AnimatedCard delay={200}>
            <Text>Card 3</Text>
          </AnimatedCard>
        </>
      );
      
      expect(getByText('Card 1')).toBeTruthy();
      expect(getByText('Card 2')).toBeTruthy();
      expect(getByText('Card 3')).toBeTruthy();
    });

    it('works as product card', () => {
      const { getByText } = render(
        <AnimatedCard>
          <Text>Product Name</Text>
          <Text>$99.99</Text>
          <Text>Add to Cart</Text>
        </AnimatedCard>
      );
      
      expect(getByText('Product Name')).toBeTruthy();
      expect(getByText('$99.99')).toBeTruthy();
      expect(getByText('Add to Cart')).toBeTruthy();
    });

    it('works as notification card', () => {
      const { getByText } = render(
        <AnimatedCard delay={0} duration={300}>
          <Text>Notification</Text>
          <Text>You have a new message</Text>
        </AnimatedCard>
      );
      
      expect(getByText('Notification')).toBeTruthy();
      expect(getByText('You have a new message')).toBeTruthy();
    });
  });

  describe('Complex Children', () => {
    it('renders deeply nested components', () => {
      const { getByText } = render(
        <AnimatedCard>
          <Text>Level 1</Text>
          <Text>
            <Text>Level 2</Text>
            <Text>
              <Text>Level 3</Text>
            </Text>
          </Text>
        </AnimatedCard>
      );
      
      expect(getByText(/Level 1/)).toBeTruthy();
    });

    it('renders components with props', () => {
      const ComponentWithProps: React.FC<{ message: string }> = ({
        message,
      }) => <Text>{message}</Text>;
      
      const { getByText } = render(
        <AnimatedCard>
          <ComponentWithProps message="Props Message" />
        </AnimatedCard>
      );
      
      expect(getByText('Props Message')).toBeTruthy();
    });

    it('renders components with state', () => {
      const StatefulComponent = () => {
        const [count] = React.useState(5);
        return <Text>Count: {count}</Text>;
      };
      
      const { getByText } = render(
        <AnimatedCard>
          <StatefulComponent />
        </AnimatedCard>
      );
      
      expect(getByText('Count: 5')).toBeTruthy();
    });

    it('renders components with hooks', () => {
      const ComponentWithHooks = () => {
        const value = React.useMemo(() => 'Memoized Value', []);
        return <Text>{value}</Text>;
      };
      
      const { getByText } = render(
        <AnimatedCard>
          <ComponentWithHooks />
        </AnimatedCard>
      );
      
      expect(getByText('Memoized Value')).toBeTruthy();
    });
  });

  describe('Performance', () => {
    it('renders large number of children efficiently', () => {
      const children = Array.from({ length: 20 }, (_, i) => (
        <Text key={i}>Item {i}</Text>
      ));
      
      const { getByText } = render(<AnimatedCard>{children}</AnimatedCard>);
      
      expect(getByText('Item 0')).toBeTruthy();
      expect(getByText('Item 10')).toBeTruthy();
      expect(getByText('Item 19')).toBeTruthy();
    });

    it('re-renders efficiently when children change', () => {
      const { rerender, getByText, queryByText } = render(
        <AnimatedCard>
          <Text>Initial Content</Text>
        </AnimatedCard>
      );
      
      expect(getByText('Initial Content')).toBeTruthy();
      
      rerender(
        <AnimatedCard>
          <Text>Updated Content</Text>
        </AnimatedCard>
      );
      
      expect(queryByText('Initial Content')).toBeNull();
      expect(getByText('Updated Content')).toBeTruthy();
    });

    it('re-renders efficiently when animation props change', () => {
      const { rerender, getByText } = render(
        <AnimatedCard delay={0} duration={400}>
          <Text>Animated Content</Text>
        </AnimatedCard>
      );
      
      expect(getByText('Animated Content')).toBeTruthy();
      
      rerender(
        <AnimatedCard delay={200} duration={600}>
          <Text>Animated Content</Text>
        </AnimatedCard>
      );
      
      expect(getByText('Animated Content')).toBeTruthy();
    });

    it('handles rapid prop changes efficiently', () => {
      const { rerender, getByText } = render(
        <AnimatedCard delay={0}>
          <Text>Content</Text>
        </AnimatedCard>
      );
      
      expect(getByText('Content')).toBeTruthy();
      
      for (let i = 1; i <= 10; i++) {
        rerender(
          <AnimatedCard delay={i * 100}>
            <Text>Content</Text>
          </AnimatedCard>
        );
        
        expect(getByText('Content')).toBeTruthy();
      }
    });
  });
});
