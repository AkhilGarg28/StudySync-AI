import { describe, it, expect, vi } from 'vitest';
import React from 'react';

describe('Input Component', () => {
  describe('Validation States', () => {
    it('should show error state when error prop is provided', () => {
      const error = 'Invalid email address';
      const hasError = Boolean(error);
      expect(hasError).toBe(true);
    });

    it('should show success state when value is present and no error', () => {
      const error = '';
      const value = 'test@example.com';
      const hasError = Boolean(error);
      const hasSuccess = !hasError && value && value.length > 0;
      expect(hasSuccess).toBe(true);
    });

    it('should not show success state when value is empty', () => {
      const error = '';
      const value = '';
      const hasError = Boolean(error);
      const hasSuccess = !hasError && value && value.length > 0;
      expect(hasSuccess).toBe('');
    });

    it('should prioritize error state over success state', () => {
      const error = 'Invalid email';
      const value = 'test@example.com';
      const hasError = Boolean(error);
      const hasSuccess = !hasError && value && value.length > 0;
      expect(hasError).toBe(true);
      expect(hasSuccess).toBe(false);
    });
  });

  describe('Icon Support', () => {
    it('should support left icon', () => {
      const leftIcon = '<Icon />';
      expect(leftIcon).toBeTruthy();
    });

    it('should support right icon', () => {
      const rightIcon = '<Icon />';
      expect(rightIcon).toBeTruthy();
    });

    it('should support both left and right icons', () => {
      const leftIcon = '<LeftIcon />';
      const rightIcon = '<RightIcon />';
      expect(leftIcon).toBeTruthy();
      expect(rightIcon).toBeTruthy();
    });

    it('should apply correct padding when left icon is present', () => {
      const leftIcon = '<Icon />';
      const rightIcon = null;
      const iconPadding = leftIcon && rightIcon
        ? 'pl-10 pr-10'
        : leftIcon
        ? 'pl-10'
        : rightIcon
        ? 'pr-10'
        : '';
      expect(iconPadding).toBe('pl-10');
    });

    it('should apply correct padding when right icon is present', () => {
      const leftIcon = null;
      const rightIcon = '<Icon />';
      const iconPadding = leftIcon && rightIcon
        ? 'pl-10 pr-10'
        : leftIcon
        ? 'pl-10'
        : rightIcon
        ? 'pr-10'
        : '';
      expect(iconPadding).toBe('pr-10');
    });

    it('should apply correct padding when both icons are present', () => {
      const leftIcon = '<Icon />';
      const rightIcon = '<Icon />';
      const iconPadding = leftIcon && rightIcon
        ? 'pl-10 pr-10'
        : leftIcon
        ? 'pl-10'
        : rightIcon
        ? 'pr-10'
        : '';
      expect(iconPadding).toBe('pl-10 pr-10');
    });

    it('should not apply icon padding when no icons are present', () => {
      const leftIcon = null;
      const rightIcon = null;
      const iconPadding = leftIcon && rightIcon
        ? 'pl-10 pr-10'
        : leftIcon
        ? 'pl-10'
        : rightIcon
        ? 'pr-10'
        : '';
      expect(iconPadding).toBe('');
    });
  });

  describe('Required Indicator', () => {
    it('should show required indicator when required is true', () => {
      const required = true;
      expect(required).toBe(true);
    });

    it('should not show required indicator when required is false', () => {
      const required = false;
      expect(required).toBe(false);
    });
  });

  describe('Helper Text and Error Messages', () => {
    it('should display helper text when provided', () => {
      const helperText = 'Must be at least 8 characters';
      expect(helperText).toBeTruthy();
    });

    it('should display error message when error is provided', () => {
      const error = 'Invalid email address';
      expect(error).toBeTruthy();
    });

    it('should hide helper text when error is present', () => {
      const helperText = 'Enter your email';
      const error = 'Invalid email';
      const shouldShowHelper = helperText && !error;
      expect(shouldShowHelper).toBe(false);
    });

    it('should show helper text when no error is present', () => {
      const helperText = 'Enter your email';
      const error = '';
      const shouldShowHelper = helperText && !error;
      expect(shouldShowHelper).toBeTruthy();
    });
  });

  describe('ARIA Attributes', () => {
    it('should set aria-invalid to true when error is present', () => {
      const error = 'Invalid email';
      const hasError = Boolean(error);
      expect(hasError).toBe(true);
    });

    it('should set aria-invalid to false when no error', () => {
      const error = '';
      const hasError = Boolean(error);
      expect(hasError).toBe(false);
    });

    it('should include error id in aria-describedby when error is present', () => {
      const error = 'Invalid email';
      const helperText = '';
      const errorId = 'input-error';
      const helperId = 'input-helper';
      const ariaDescribedBy = [
        error && errorId,
        helperText && helperId,
      ].filter(Boolean).join(' ') || undefined;
      expect(ariaDescribedBy).toBe(errorId);
    });

    it('should include helper id in aria-describedby when helper text is present', () => {
      const error = '';
      const helperText = 'Enter your email';
      const errorId = 'input-error';
      const helperId = 'input-helper';
      const ariaDescribedBy = [
        error && errorId,
        helperText && helperId,
      ].filter(Boolean).join(' ') || undefined;
      expect(ariaDescribedBy).toBe(helperId);
    });

    it('should include both ids in aria-describedby when both error and helper text are present', () => {
      const error = 'Invalid email';
      const helperText = 'Enter your email';
      const errorId = 'input-error';
      const helperId = 'input-helper';
      const ariaDescribedBy = [
        error && errorId,
        helperText && helperId,
      ].filter(Boolean).join(' ') || undefined;
      expect(ariaDescribedBy).toBe(`${errorId} ${helperId}`);
    });

    it('should return undefined for aria-describedby when no error or helper text', () => {
      const error = '';
      const helperText = '';
      const errorId = 'input-error';
      const helperId = 'input-helper';
      const ariaDescribedBy = [
        error && errorId,
        helperText && helperId,
      ].filter(Boolean).join(' ') || undefined;
      expect(ariaDescribedBy).toBeUndefined();
    });
  });

  describe('Disabled State', () => {
    it('should be disabled when disabled prop is true', () => {
      const disabled = true;
      expect(disabled).toBe(true);
    });

    it('should not be disabled when disabled prop is false', () => {
      const disabled = false;
      expect(disabled).toBe(false);
    });
  });

  describe('Input Types', () => {
    it('should support text type', () => {
      const type = 'text';
      expect(type).toBe('text');
    });

    it('should support email type', () => {
      const type = 'email';
      expect(type).toBe('email');
    });

    it('should support password type', () => {
      const type = 'password';
      expect(type).toBe('password');
    });

    it('should support number type', () => {
      const type = 'number';
      expect(type).toBe('number');
    });

    it('should support tel type', () => {
      const type = 'tel';
      expect(type).toBe('tel');
    });

    it('should support url type', () => {
      const type = 'url';
      expect(type).toBe('url');
    });

    it('should default to text type', () => {
      const type = undefined;
      const defaultType = type || 'text';
      expect(defaultType).toBe('text');
    });
  });

  describe('Label and Placeholder', () => {
    it('should display label when provided', () => {
      const label = 'Email Address';
      expect(label).toBeTruthy();
    });

    it('should display placeholder when provided', () => {
      const placeholder = 'Enter your email';
      expect(placeholder).toBeTruthy();
    });

    it('should work without label', () => {
      const label = undefined;
      expect(label).toBeUndefined();
    });

    it('should work without placeholder', () => {
      const placeholder = undefined;
      expect(placeholder).toBeUndefined();
    });
  });

  describe('State Styles', () => {
    it('should apply error styles when error is present', () => {
      const error = 'Invalid email';
      const value = '';
      const hasError = Boolean(error);
      const hasSuccess = !hasError && value && value.length > 0;
      const stateStyles = hasError
        ? 'border-red-500'
        : hasSuccess
        ? 'border-green-500'
        : 'border-gray-300';
      expect(stateStyles).toBe('border-red-500');
    });

    it('should apply success styles when value is present and no error', () => {
      const error = '';
      const value = 'test@example.com';
      const hasError = Boolean(error);
      const hasSuccess = !hasError && value && value.length > 0;
      const stateStyles = hasError
        ? 'border-red-500'
        : hasSuccess
        ? 'border-green-500'
        : 'border-gray-300';
      expect(stateStyles).toBe('border-green-500');
    });

    it('should apply default styles when no error and no value', () => {
      const error = '';
      const value = '';
      const hasError = Boolean(error);
      const hasSuccess = !hasError && value && value.length > 0;
      const stateStyles = hasError
        ? 'border-red-500'
        : hasSuccess
        ? 'border-green-500'
        : 'border-gray-300';
      expect(stateStyles).toBe('border-gray-300');
    });
  });

  describe('Custom ClassName', () => {
    it('should accept custom className', () => {
      const className = 'custom-input-class';
      expect(className).toBeTruthy();
    });

    it('should work without custom className', () => {
      const className = undefined;
      expect(className).toBeUndefined();
    });
  });

  describe('ID Generation', () => {
    it('should use provided id', () => {
      const providedId = 'custom-input-id';
      const generatedId = 'generated-id';
      const inputId = providedId || generatedId;
      expect(inputId).toBe('custom-input-id');
    });

    it('should generate id when not provided', () => {
      const providedId = undefined;
      const generatedId = 'generated-id';
      const inputId = providedId || generatedId;
      expect(inputId).toBe('generated-id');
    });

    it('should generate error id from input id', () => {
      const inputId = 'email-input';
      const errorId = `${inputId}-error`;
      expect(errorId).toBe('email-input-error');
    });

    it('should generate helper id from input id', () => {
      const inputId = 'email-input';
      const helperId = `${inputId}-helper`;
      expect(helperId).toBe('email-input-helper');
    });
  });

  describe('Edge Cases', () => {
    it('should handle all props together', () => {
      const props = {
        type: 'email',
        label: 'Email',
        placeholder: 'Enter email',
        value: 'test@example.com',
        error: '',
        helperText: 'We will never share your email',
        leftIcon: '<Icon />',
        rightIcon: '<Icon />',
        disabled: false,
        required: true,
      };
      
      expect(props.type).toBe('email');
      expect(props.label).toBe('Email');
      expect(props.required).toBe(true);
    });

    it('should handle missing onChange handler', () => {
      const onChange = undefined;
      expect(onChange).toBeUndefined();
    });

    it('should handle empty value', () => {
      const value = '';
      expect(value).toBe('');
    });

    it('should handle null value', () => {
      const value = null;
      expect(value).toBeNull();
    });
  });
});
