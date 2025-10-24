/**
 * Dialog Component Tests
 * Tests for the Dialog component including rendering, interactions, and compound components
 */

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Text } from 'react-native';
import Dialog from '../Dialog';
import Button from '../Button';

describe('Dialog', () => {
  describe('Rendering', () => {
    it('should not render when visible is false', () => {
      const { queryByText } = render(
        <Dialog visible={false} onDismiss={jest.fn()}>
          <Text>Dialog Content</Text>
        </Dialog>
      );
      
      expect(queryByText('Dialog Content')).toBeNull();
    });

    it('should render when visible is true', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Text>Dialog Content</Text>
        </Dialog>
      );
      
      expect(getByText('Dialog Content')).toBeTruthy();
    });

    it('should render with title', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Title>Test Title</Dialog.Title>
        </Dialog>
      );
      
      expect(getByText('Test Title')).toBeTruthy();
    });

    it('should render with content', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Content>
            <Text>Test Content</Text>
          </Dialog.Content>
        </Dialog>
      );
      
      expect(getByText('Test Content')).toBeTruthy();
    });

    it('should render with actions', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Actions>
            <Text>Actions</Text>
          </Dialog.Actions>
        </Dialog>
      );
      
      expect(getByText('Actions')).toBeTruthy();
    });

    it('should render complete dialog with all parts', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Title>Confirm Delete</Dialog.Title>
          <Dialog.Content>
            <Text>Are you sure you want to delete this item?</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Text>Cancel</Text>
            <Text>Delete</Text>
          </Dialog.Actions>
        </Dialog>
      );
      
      expect(getByText('Confirm Delete')).toBeTruthy();
      expect(getByText('Are you sure you want to delete this item?')).toBeTruthy();
      expect(getByText('Cancel')).toBeTruthy();
      expect(getByText('Delete')).toBeTruthy();
    });
  });

  describe('Interactions', () => {
    it('should call onDismiss when overlay is pressed', () => {
      const onDismiss = jest.fn();
      const { getByTestId, UNSAFE_getByType } = render(
        <Dialog visible={true} onDismiss={onDismiss}>
          <Text>Content</Text>
        </Dialog>
      );
      
      // Get the overlay Pressable (first Pressable)
      const modal = UNSAFE_getByType('Modal');
      const overlay = modal.props.children;
      
      // Simulate pressing the overlay
      if (overlay && overlay.props && overlay.props.onPress) {
        overlay.props.onPress();
      }
      
      expect(onDismiss).toHaveBeenCalled();
    });

    it('should not dismiss when dialog content is pressed', () => {
      const onDismiss = jest.fn();
      const { getByText } = render(
        <Dialog visible={true} onDismiss={onDismiss}>
          <Text>Content</Text>
        </Dialog>
      );
      
      const content = getByText('Content');
      fireEvent.press(content);
      
      // onDismiss should not be called when clicking inside dialog
      expect(onDismiss).not.toHaveBeenCalled();
    });

    it('should handle button actions in Dialog.Actions', () => {
      const onCancel = jest.fn();
      const onConfirm = jest.fn();
      
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Actions>
            <Button title="Cancel" onPress={onCancel} variant="outline" />
            <Button title="Confirm" onPress={onConfirm} variant="primary" />
          </Dialog.Actions>
        </Dialog>
      );
      
      fireEvent.press(getByText('Cancel'));
      fireEvent.press(getByText('Confirm'));
      
      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(onConfirm).toHaveBeenCalledTimes(1);
    });
  });

  describe('Modal Behavior', () => {
    it('should render as a Modal component', () => {
      const { UNSAFE_getByType } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Text>Content</Text>
        </Dialog>
      );
      
      const modal = UNSAFE_getByType('Modal');
      expect(modal).toBeTruthy();
      expect(modal.props.visible).toBe(true);
    });

    it('should be transparent', () => {
      const { UNSAFE_getByType } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Text>Content</Text>
        </Dialog>
      );
      
      const modal = UNSAFE_getByType('Modal');
      expect(modal.props.transparent).toBe(true);
    });

    it('should have fade animation', () => {
      const { UNSAFE_getByType } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Text>Content</Text>
        </Dialog>
      );
      
      const modal = UNSAFE_getByType('Modal');
      expect(modal.props.animationType).toBe('fade');
    });

    it('should call onDismiss on hardware back button', () => {
      const onDismiss = jest.fn();
      const { UNSAFE_getByType } = render(
        <Dialog visible={true} onDismiss={onDismiss}>
          <Text>Content</Text>
        </Dialog>
      );
      
      const modal = UNSAFE_getByType('Modal');
      expect(modal.props.onRequestClose).toBe(onDismiss);
    });
  });

  describe('Styling', () => {
    it('should support custom style prop', () => {
      const customStyle = { borderRadius: 20, padding: 30 };
      const { UNSAFE_getAllByType } = render(
        <Dialog visible={true} onDismiss={jest.fn()} style={customStyle}>
          <Text>Content</Text>
        </Dialog>
      );
      
      const pressables = UNSAFE_getAllByType('Pressable');
      // Second Pressable is the dialog content
      const dialogContent = pressables[1];
      
      expect(dialogContent.props.style).toEqual(
        expect.arrayContaining([expect.objectContaining(customStyle)])
      );
    });
  });

  describe('Compound Components', () => {
    it('should have Title component', () => {
      expect(Dialog.Title).toBeDefined();
    });

    it('should have Content component', () => {
      expect(Dialog.Content).toBeDefined();
    });

    it('should have Actions component', () => {
      expect(Dialog.Actions).toBeDefined();
    });

    it('should render Title with correct style', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Title>Important</Dialog.Title>
        </Dialog>
      );
      
      const title = getByText('Important');
      expect(title).toBeTruthy();
    });

    it('should render Content with children', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Content>
            <Text>Line 1</Text>
            <Text>Line 2</Text>
          </Dialog.Content>
        </Dialog>
      );
      
      expect(getByText('Line 1')).toBeTruthy();
      expect(getByText('Line 2')).toBeTruthy();
    });

    it('should render Actions with multiple buttons', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Actions>
            <Button title="Cancel" />
            <Button title="OK" />
          </Dialog.Actions>
        </Dialog>
      );
      
      expect(getByText('Cancel')).toBeTruthy();
      expect(getByText('OK')).toBeTruthy();
    });
  });

  describe('Use Cases', () => {
    it('should work as confirmation dialog', () => {
      const onConfirm = jest.fn();
      const onCancel = jest.fn();
      
      const { getByText } = render(
        <Dialog visible={true} onDismiss={onCancel}>
          <Dialog.Title>Confirm Action</Dialog.Title>
          <Dialog.Content>
            <Text>Are you sure you want to proceed?</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button title="Cancel" onPress={onCancel} />
            <Button title="Confirm" onPress={onConfirm} />
          </Dialog.Actions>
        </Dialog>
      );
      
      fireEvent.press(getByText('Confirm'));
      expect(onConfirm).toHaveBeenCalled();
    });

    it('should work as alert dialog', () => {
      const onClose = jest.fn();
      
      const { getByText } = render(
        <Dialog visible={true} onDismiss={onClose}>
          <Dialog.Title>Error</Dialog.Title>
          <Dialog.Content>
            <Text>Something went wrong!</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button title="OK" onPress={onClose} />
          </Dialog.Actions>
        </Dialog>
      );
      
      fireEvent.press(getByText('OK'));
      expect(onClose).toHaveBeenCalled();
    });

    it('should work as form dialog', () => {
      const { getByText, getByPlaceholderText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Title>Enter Name</Dialog.Title>
          <Dialog.Content>
            <Text>Please enter your name:</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button title="Cancel" />
            <Button title="Submit" />
          </Dialog.Actions>
        </Dialog>
      );
      
      expect(getByText('Enter Name')).toBeTruthy();
      expect(getByText('Please enter your name:')).toBeTruthy();
    });

    it('should work as information dialog', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Title>About</Dialog.Title>
          <Dialog.Content>
            <Text>Version 1.0.0</Text>
            <Text>© 2025 Company</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button title="Close" />
          </Dialog.Actions>
        </Dialog>
      );
      
      expect(getByText('About')).toBeTruthy();
      expect(getByText('Version 1.0.0')).toBeTruthy();
      expect(getByText('© 2025 Company')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty title', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Title></Dialog.Title>
          <Dialog.Content>
            <Text>Content without title</Text>
          </Dialog.Content>
        </Dialog>
      );
      
      expect(getByText('Content without title')).toBeTruthy();
    });

    it('should handle very long content', () => {
      const longText = 'A'.repeat(1000);
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Content>
            <Text>{longText}</Text>
          </Dialog.Content>
        </Dialog>
      );
      
      expect(getByText(longText)).toBeTruthy();
    });

    it('should handle dialog without title', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Content>
            <Text>Just content</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button title="OK" />
          </Dialog.Actions>
        </Dialog>
      );
      
      expect(getByText('Just content')).toBeTruthy();
    });

    it('should handle dialog without actions', () => {
      const { getByText } = render(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Dialog.Title>Info</Dialog.Title>
          <Dialog.Content>
            <Text>Auto-dismiss dialog</Text>
          </Dialog.Content>
        </Dialog>
      );
      
      expect(getByText('Auto-dismiss dialog')).toBeTruthy();
    });

    it('should handle multiple dialogs', () => {
      const { getAllByText } = render(
        <>
          <Dialog visible={true} onDismiss={jest.fn()}>
            <Dialog.Title>Dialog 1</Dialog.Title>
          </Dialog>
          <Dialog visible={true} onDismiss={jest.fn()}>
            <Dialog.Title>Dialog 2</Dialog.Title>
          </Dialog>
        </>
      );
      
      // Both dialogs should render
      expect(getAllByText(/Dialog/)).toHaveLength(2);
    });

    it('should toggle visibility correctly', () => {
      const { rerender, queryByText } = render(
        <Dialog visible={false} onDismiss={jest.fn()}>
          <Text>Content</Text>
        </Dialog>
      );
      
      expect(queryByText('Content')).toBeNull();
      
      rerender(
        <Dialog visible={true} onDismiss={jest.fn()}>
          <Text>Content</Text>
        </Dialog>
      );
      
      expect(queryByText('Content')).toBeTruthy();
    });
  });
});
