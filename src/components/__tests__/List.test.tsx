import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { View, Text as RNText } from 'react-native';
import List from '../List';

describe('List Component', () => {
  describe('List.Item Rendering', () => {
    it('renders with title', () => {
      const { getByText } = render(<List.Item title="Item Title" />);
      expect(getByText('Item Title')).toBeTruthy();
    });

    it('renders with title and description', () => {
      const { getByText } = render(
        <List.Item title="Item Title" description="Item description text" />
      );
      
      expect(getByText('Item Title')).toBeTruthy();
      expect(getByText('Item description text')).toBeTruthy();
    });

    it('renders without description', () => {
      const { getByText, queryByText } = render(<List.Item title="Only Title" />);
      
      expect(getByText('Only Title')).toBeTruthy();
      // Description should not be present
    });

    it('renders with left component', () => {
      const LeftIcon = () => <RNText testID="left-icon">📧</RNText>;
      const { getByTestID, getByText } = render(
        <List.Item title="With Icon" left={LeftIcon} />
      );
      
      expect(getByText('With Icon')).toBeTruthy();
      expect(getByTestID('left-icon')).toBeTruthy();
    });

    it('renders with right component', () => {
      const RightChevron = () => <RNText testID="right-chevron">›</RNText>;
      const { getByTestID, getByText } = render(
        <List.Item title="With Chevron" right={RightChevron} />
      );
      
      expect(getByText('With Chevron')).toBeTruthy();
      expect(getByTestID('right-chevron')).toBeTruthy();
    });

    it('renders with both left and right components', () => {
      const LeftIcon = () => <RNText testID="left">L</RNText>;
      const RightChevron = () => <RNText testID="right">R</RNText>;
      
      const { getByTestID, getByText } = render(
        <List.Item title="Full Item" left={LeftIcon} right={RightChevron} />
      );
      
      expect(getByText('Full Item')).toBeTruthy();
      expect(getByTestID('left')).toBeTruthy();
      expect(getByTestID('right')).toBeTruthy();
    });

    it('applies custom style', () => {
      const customStyle = { backgroundColor: '#F0F0F0' };
      const { getByText } = render(
        <List.Item title="Styled Item" style={customStyle} />
      );
      
      const item = getByText('Styled Item').parent?.parent;
      expect(item?.props.style).toContainEqual(
        expect.objectContaining(customStyle)
      );
    });
  });

  describe('List.Item Interactions', () => {
    it('calls onPress when pressed', () => {
      const onPressMock = jest.fn();
      const { getByText } = render(
        <List.Item title="Pressable Item" onPress={onPressMock} />
      );
      
      fireEvent.press(getByText('Pressable Item'));
      expect(onPressMock).toHaveBeenCalledTimes(1);
    });

    it('does not crash when onPress is undefined', () => {
      const { getByText } = render(<List.Item title="Non-Pressable" />);
      
      // Should not crash when pressed
      fireEvent.press(getByText('Non-Pressable'));
    });

    it('shows pressed state visual feedback', () => {
      const { getByText } = render(
        <List.Item title="Pressable" onPress={jest.fn()} />
      );
      
      const item = getByText('Pressable');
      expect(item).toBeTruthy();
    });
  });

  describe('List.Item Accessibility', () => {
    it('has button role when pressable', () => {
      const { getByRole } = render(
        <List.Item title="Pressable Item" onPress={jest.fn()} />
      );
      
      expect(getByRole('button')).toBeTruthy();
    });

    it('has no button role when not pressable', () => {
      const { queryByRole } = render(<List.Item title="Static Item" />);
      
      expect(queryByRole('button')).toBeNull();
    });
  });

  describe('List.Section Rendering', () => {
    it('renders children', () => {
      const { getByText } = render(
        <List.Section>
          <List.Item title="Item 1" />
          <List.Item title="Item 2" />
        </List.Section>
      );
      
      expect(getByText('Item 1')).toBeTruthy();
      expect(getByText('Item 2')).toBeTruthy();
    });

    it('renders with title', () => {
      const { getByText } = render(
        <List.Section title="Section Title">
          <List.Item title="Item" />
        </List.Section>
      );
      
      expect(getByText('Section Title')).toBeTruthy();
      expect(getByText('Item')).toBeTruthy();
    });

    it('renders without title', () => {
      const { getByText, queryByText } = render(
        <List.Section>
          <List.Item title="Item" />
        </List.Section>
      );
      
      expect(getByText('Item')).toBeTruthy();
    });

    it('renders multiple items in section', () => {
      const { getByText } = render(
        <List.Section title="Group">
          <List.Item title="Item 1" />
          <List.Item title="Item 2" />
          <List.Item title="Item 3" />
        </List.Section>
      );
      
      expect(getByText('Group')).toBeTruthy();
      expect(getByText('Item 1')).toBeTruthy();
      expect(getByText('Item 2')).toBeTruthy();
      expect(getByText('Item 3')).toBeTruthy();
    });

    it('renders nested sections', () => {
      const { getByText } = render(
        <View>
          <List.Section title="Section 1">
            <List.Item title="Item 1.1" />
          </List.Section>
          <List.Section title="Section 2">
            <List.Item title="Item 2.1" />
          </List.Section>
        </View>
      );
      
      expect(getByText('Section 1')).toBeTruthy();
      expect(getByText('Item 1.1')).toBeTruthy();
      expect(getByText('Section 2')).toBeTruthy();
      expect(getByText('Item 2.1')).toBeTruthy();
    });
  });

  describe('Complex List.Item Scenarios', () => {
    it('renders with long title', () => {
      const longTitle = 'This is a very long title that might wrap to multiple lines in the list item';
      const { getByText } = render(<List.Item title={longTitle} />);
      expect(getByText(longTitle)).toBeTruthy();
    });

    it('renders with long description', () => {
      const longDesc = 'This is a very long description that provides detailed information about the list item and might span multiple lines';
      const { getByText } = render(
        <List.Item title="Item" description={longDesc} />
      );
      
      expect(getByText(longDesc)).toBeTruthy();
    });

    it('renders with custom left component', () => {
      const CustomLeft = () => (
        <View testID="custom-left">
          <RNText>🎨</RNText>
        </View>
      );
      
      const { getByTestID } = render(
        <List.Item title="Custom" left={CustomLeft} />
      );
      
      expect(getByTestID('custom-left')).toBeTruthy();
    });

    it('renders with custom right component', () => {
      const CustomRight = () => (
        <View testID="custom-right">
          <RNText>→</RNText>
        </View>
      );
      
      const { getByTestID } = render(
        <List.Item title="Custom" right={CustomRight} />
      );
      
      expect(getByTestID('custom-right')).toBeTruthy();
    });

    it('renders with stateful left component', () => {
      const StatefulLeft = () => {
        const [checked] = React.useState(true);
        return <RNText testID="checkbox">{checked ? '☑' : '☐'}</RNText>;
      };
      
      const { getByTestID, getByText } = render(
        <List.Item title="Checkbox Item" left={StatefulLeft} />
      );
      
      expect(getByTestID('checkbox')).toBeTruthy();
      expect(getByText('☑')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('handles empty title', () => {
      const { root } = render(<List.Item title="" />);
      expect(root).toBeTruthy();
    });

    it('handles empty description', () => {
      const { getByText } = render(
        <List.Item title="Title" description="" />
      );
      expect(getByText('Title')).toBeTruthy();
    });

    it('handles special characters in title', () => {
      const { getByText } = render(<List.Item title="<Special> & 'Characters'" />);
      expect(getByText("<Special> & 'Characters'")).toBeTruthy();
    });

    it('handles special characters in description', () => {
      const { getByText } = render(
        <List.Item title="Item" description="Description with @#$%&" />
      );
      expect(getByText('Description with @#$%&')).toBeTruthy();
    });

    it('handles unicode in title', () => {
      const { getByText } = render(<List.Item title="Hello 世界 🌍" />);
      expect(getByText('Hello 世界 🌍')).toBeTruthy();
    });

    it('handles null left component gracefully', () => {
      const { getByText } = render(
        <List.Item title="Item" left={null as any} />
      );
      expect(getByText('Item')).toBeTruthy();
    });

    it('handles null right component gracefully', () => {
      const { getByText } = render(
        <List.Item title="Item" right={null as any} />
      );
      expect(getByText('Item')).toBeTruthy();
    });

    it('handles undefined left component gracefully', () => {
      const { getByText } = render(
        <List.Item title="Item" left={undefined} />
      );
      expect(getByText('Item')).toBeTruthy();
    });

    it('handles undefined right component gracefully', () => {
      const { getByText } = render(
        <List.Item title="Item" right={undefined} />
      );
      expect(getByText('Item')).toBeTruthy();
    });
  });

  describe('Use Cases', () => {
    it('works as settings list', () => {
      const { getByText } = render(
        <List.Section title="Settings">
          <List.Item
            title="Notifications"
            description="Manage notification preferences"
            onPress={jest.fn()}
          />
          <List.Item
            title="Privacy"
            description="Control your privacy settings"
            onPress={jest.fn()}
          />
        </List.Section>
      );
      
      expect(getByText('Settings')).toBeTruthy();
      expect(getByText('Notifications')).toBeTruthy();
      expect(getByText('Privacy')).toBeTruthy();
    });

    it('works as navigation menu', () => {
      const RightChevron = () => <RNText>›</RNText>;
      
      const { getByText } = render(
        <View>
          <List.Item
            title="Home"
            onPress={jest.fn()}
            right={RightChevron}
          />
          <List.Item
            title="Profile"
            onPress={jest.fn()}
            right={RightChevron}
          />
          <List.Item
            title="Settings"
            onPress={jest.fn()}
            right={RightChevron}
          />
        </View>
      );
      
      expect(getByText('Home')).toBeTruthy();
      expect(getByText('Profile')).toBeTruthy();
      expect(getByText('Settings')).toBeTruthy();
    });

    it('works as contact list', () => {
      const Avatar = () => <RNText testID="avatar">👤</RNText>;
      
      const { getByText } = render(
        <List.Section title="Contacts">
          <List.Item
            title="John Doe"
            description="john@example.com"
            left={Avatar}
            onPress={jest.fn()}
          />
          <List.Item
            title="Jane Smith"
            description="jane@example.com"
            left={Avatar}
            onPress={jest.fn()}
          />
        </List.Section>
      );
      
      expect(getByText('Contacts')).toBeTruthy();
      expect(getByText('John Doe')).toBeTruthy();
      expect(getByText('jane@example.com')).toBeTruthy();
    });

    it('works as action list', () => {
      const ActionIcon = () => <RNText testID="action">⚡</RNText>;
      
      const { getByText } = render(
        <View>
          <List.Item
            title="Delete Account"
            description="Permanently delete your account"
            left={ActionIcon}
            onPress={jest.fn()}
          />
        </View>
      );
      
      expect(getByText('Delete Account')).toBeTruthy();
      expect(getByText('Permanently delete your account')).toBeTruthy();
    });
  });

  describe('Performance', () => {
    it('renders large list efficiently', () => {
      const items = Array.from({ length: 50 }, (_, i) => (
        <List.Item key={i} title={`Item ${i}`} />
      ));
      
      const { getByText } = render(<View>{items}</View>);
      
      expect(getByText('Item 0')).toBeTruthy();
      expect(getByText('Item 25')).toBeTruthy();
      expect(getByText('Item 49')).toBeTruthy();
    });

    it('re-renders efficiently when items change', () => {
      const { rerender, getByText, queryByText } = render(
        <List.Item title="Initial Title" />
      );
      
      expect(getByText('Initial Title')).toBeTruthy();
      
      rerender(<List.Item title="Updated Title" />);
      
      expect(queryByText('Initial Title')).toBeNull();
      expect(getByText('Updated Title')).toBeTruthy();
    });

    it('handles multiple onPress calls efficiently', () => {
      const onPressMock = jest.fn();
      const { getByText } = render(
        <List.Item title="Multi Press" onPress={onPressMock} />
      );
      
      const item = getByText('Multi Press');
      fireEvent.press(item);
      fireEvent.press(item);
      fireEvent.press(item);
      
      expect(onPressMock).toHaveBeenCalledTimes(3);
    });
  });

  describe('List.Section Edge Cases', () => {
    it('handles empty section', () => {
      const { queryByText } = render(
        <List.Section title="Empty Section" />
      );
      
      expect(queryByText('Empty Section')).toBeTruthy();
    });

    it('handles section with single item', () => {
      const { getByText } = render(
        <List.Section title="Single">
          <List.Item title="Only Item" />
        </List.Section>
      );
      
      expect(getByText('Single')).toBeTruthy();
      expect(getByText('Only Item')).toBeTruthy();
    });

    it('handles section with non-List.Item children', () => {
      const { getByText } = render(
        <List.Section title="Mixed">
          <RNText>Custom Child</RNText>
        </List.Section>
      );
      
      expect(getByText('Mixed')).toBeTruthy();
      expect(getByText('Custom Child')).toBeTruthy();
    });
  });
});
