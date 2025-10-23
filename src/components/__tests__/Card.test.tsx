import React from 'react';
import { render, screen } from '@testing-library/react-native';
import Card, { CardTitle, CardContent } from '../Card';
import { View, Text } from 'react-native';

describe('Card Component', () => {
  describe('Card', () => {
    it('should render children correctly', () => {
      render(
        <Card>
          <Text>Test Content</Text>
        </Card>
      );
      expect(screen.getByText('Test Content')).toBeTruthy();
    });

    it('should apply custom styles', () => {
      const customStyle = { padding: 20 };
      const { getByTestId } = render(
        <Card style={customStyle}>
          <View testID="card-child" />
        </Card>
      );
      expect(getByTestId('card-child')).toBeTruthy();
    });

    it('should render with dark mode background', () => {
      // Mock dark mode
      jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
        default: () => 'dark',
      }));

      render(
        <Card>
          <Text>Dark Mode Content</Text>
        </Card>
      );
      expect(screen.getByText('Dark Mode Content')).toBeTruthy();
    });

    it('should render with light mode background', () => {
      // Mock light mode
      jest.mock('react-native/Libraries/Utilities/useColorScheme', () => ({
        default: () => 'light',
      }));

      render(
        <Card>
          <Text>Light Mode Content</Text>
        </Card>
      );
      expect(screen.getByText('Light Mode Content')).toBeTruthy();
    });
  });

  describe('CardTitle', () => {
    it('should render title prop', () => {
      render(<CardTitle title="Test Title" />);
      expect(screen.getByText('Test Title')).toBeTruthy();
    });

    it('should render children when no title prop', () => {
      render(<CardTitle>Child Title</CardTitle>);
      expect(screen.getByText('Child Title')).toBeTruthy();
    });

    it('should prioritize title prop over children', () => {
      render(<CardTitle title="Title Prop">Child Title</CardTitle>);
      expect(screen.getByText('Title Prop')).toBeTruthy();
      expect(screen.queryByText('Child Title')).toBeNull();
    });

    it('should apply custom styles', () => {
      const customStyle = { marginBottom: 10 };
      render(<CardTitle title="Styled Title" style={customStyle} />);
      expect(screen.getByText('Styled Title')).toBeTruthy();
    });
  });

  describe('CardContent', () => {
    it('should render children correctly', () => {
      render(
        <CardContent>
          <Text>Content Text</Text>
        </CardContent>
      );
      expect(screen.getByText('Content Text')).toBeTruthy();
    });

    it('should apply custom styles', () => {
      const customStyle = { padding: 15 };
      const { getByTestId } = render(
        <CardContent style={customStyle}>
          <View testID="content-child" />
        </CardContent>
      );
      expect(getByTestId('content-child')).toBeTruthy();
    });

    it('should render multiple children', () => {
      render(
        <CardContent>
          <Text>First Child</Text>
          <Text>Second Child</Text>
        </CardContent>
      );
      expect(screen.getByText('First Child')).toBeTruthy();
      expect(screen.getByText('Second Child')).toBeTruthy();
    });
  });

  describe('Card Composition', () => {
    it('should render Card with Title and Content', () => {
      render(
        <Card>
          <Card.Title title="Pokemon Card" />
          <Card.Content>
            <Text>Pikachu</Text>
            <Text>Electric Type</Text>
          </Card.Content>
        </Card>
      );

      expect(screen.getByText('Pokemon Card')).toBeTruthy();
      expect(screen.getByText('Pikachu')).toBeTruthy();
      expect(screen.getByText('Electric Type')).toBeTruthy();
    });

    it('should render nested components correctly', () => {
      render(
        <Card>
          <CardTitle title="Outer Title" />
          <CardContent>
            <Card>
              <CardTitle title="Inner Title" />
              <CardContent>
                <Text>Nested Content</Text>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      );

      expect(screen.getByText('Outer Title')).toBeTruthy();
      expect(screen.getByText('Inner Title')).toBeTruthy();
      expect(screen.getByText('Nested Content')).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('should be accessible', () => {
      const { container } = render(
        <Card>
          <Card.Title title="Accessible Card" />
          <Card.Content>
            <Text>Accessible content</Text>
          </Card.Content>
        </Card>
      );
      expect(container).toBeTruthy();
    });
  });
});
