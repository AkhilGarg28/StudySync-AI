import React, { useState } from 'react';
import Input from './Input';

/**
 * Example usage of the Input component
 */
export default function InputExample() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    // Simple email validation
    if (value && !value.includes('@')) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }
  };

  // Icons
  const EmailIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );

  const LockIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  );

  const UserIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );

  const CheckIcon = () => (
    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );

  return (
    <div className="max-w-2xl mx-auto p-8 space-y-8">
      <h1 className="text-3xl font-bold mb-8">Input Component Examples</h1>

      {/* Basic Input */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Basic Input</h2>
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={handleEmailChange}
        />
      </section>

      {/* Input with Helper Text */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Input with Helper Text</h2>
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          helperText="Must be at least 8 characters with uppercase, lowercase, and numbers"
        />
      </section>

      {/* Required Input */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Required Input</h2>
        <Input
          label="Username"
          type="text"
          placeholder="Choose a username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          helperText="This field is required"
        />
      </section>

      {/* Input with Error */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Input with Error</h2>
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={handleEmailChange}
          error={emailError}
          helperText="We'll never share your email with anyone else"
        />
      </section>

      {/* Input with Left Icon */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Input with Left Icon</h2>
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          leftIcon={<EmailIcon />}
        />
      </section>

      {/* Input with Right Icon */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Input with Right Icon (Success)</h2>
        <Input
          label="Username"
          type="text"
          placeholder="Choose a username"
          value="johndoe"
          rightIcon={<CheckIcon />}
        />
      </section>

      {/* Input with Both Icons */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Input with Both Icons</h2>
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          leftIcon={<LockIcon />}
          rightIcon={<CheckIcon />}
          value="SecurePass123"
        />
      </section>

      {/* Disabled Input */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Disabled Input</h2>
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value="user@example.com"
          disabled
          helperText="This field is disabled"
        />
      </section>

      {/* Different Input Types */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Different Input Types</h2>
        <div className="space-y-4">
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 123-4567"
          />
          <Input
            label="Website URL"
            type="url"
            placeholder="https://example.com"
          />
          <Input
            label="Age"
            type="number"
            placeholder="Enter your age"
          />
        </div>
      </section>

      {/* Validation States */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Validation States</h2>
        <div className="space-y-4">
          <Input
            label="Valid Email"
            type="email"
            value="user@example.com"
            leftIcon={<EmailIcon />}
            helperText="Email is valid"
          />
          <Input
            label="Invalid Email"
            type="email"
            value="invalid-email"
            leftIcon={<EmailIcon />}
            error="Please enter a valid email address"
          />
        </div>
      </section>
    </div>
  );
}
