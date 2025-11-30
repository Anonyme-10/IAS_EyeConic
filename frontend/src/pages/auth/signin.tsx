import AuthLayout from '../../components/auth/AuthLayout';
import SignInForm from '../../components/auth/SignInForm';

/**
 * SignIn Page - User authentication
 */
export default function SignIn() {
  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to access your digital twin dashboard"
    >
      <SignInForm />
    </AuthLayout>
  );
}
