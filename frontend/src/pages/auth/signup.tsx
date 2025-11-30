import AuthLayout from '../../components/auth/AuthLayout';
import SignUpForm from '../../components/auth/SignUpForm';

/**
 * SignUp Page - New user registration
 */
export default function SignUp() {
  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join Eyeconic to monitor your industrial environment"
    >
      <SignUpForm />
    </AuthLayout>
  );
}
