import { useState } from 'react';
import {
  Button,
  Checkbox,
  Form,
  FormGroup,
  InlineNotification,
  Link,
  PasswordInput,
  Stack,
  TextInput,
  Tile,
} from '@carbon/react';
import { Login } from '@carbon/icons-react';
import './LoginForm.scss';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError('Enter both username and password to continue.');
      return;
    }

    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setError('');
      // Demo: replace with real authentication
      console.log({ username, rememberMe });
    }, 600);
  };

  return (
    <Tile className="login-form">
      <div className="login-form__header">
        <Login size={32} className="login-form__icon" aria-hidden />
        <h1 className="login-form__title">Sign in</h1>
        <p className="login-form__subtitle">
          Enter your credentials to access your account
        </p>
      </div>

      {error && (
        <InlineNotification
          kind="error"
          title="Unable to sign in"
          subtitle={error}
          lowContrast
          hideCloseButton
          className="login-form__notification"
        />
      )}

      <Form onSubmit={handleSubmit}>
        <Stack gap={6}>
          <FormGroup legendText="">
            <TextInput
              id="username"
              labelText="Username"
              placeholder="Enter your username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              disabled={isSubmitting}
              required
            />
            <PasswordInput
              id="password"
              labelText="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              disabled={isSubmitting}
              required
            />
          </FormGroup>

          <div className="login-form__options">
            <Checkbox
              id="remember-me"
              labelText="Remember me"
              checked={rememberMe}
              onChange={(_, { checked }) => setRememberMe(checked)}
              disabled={isSubmitting}
            />
            <Link href="#">Forgot password?</Link>
          </div>

          <Button
            type="submit"
            kind="primary"
            size="lg"
            className="login-form__submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </Button>
        </Stack>
      </Form>

      <p className="login-form__footer">
        Don&apos;t have an account? <Link href="#">Create account</Link>
      </p>
    </Tile>
  );
}
