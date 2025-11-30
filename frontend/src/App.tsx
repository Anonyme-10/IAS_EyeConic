import { ThemeProvider } from "./contexts/ThemeContext";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import AuthSuccess from "./pages/auth/auth-success";
import ForgotPasswordPage from "./pages/auth/forgot-password";
import ResetPasswordPage from "./pages/auth/reset-password";
import SignIn from "./pages/auth/signin";
import SignUp from "./pages/auth/signup";

export default function App() {
  // Simple routing based on pathname (for demo purposes)
  // For production, use react-router-dom
  const path = window.location.pathname;

  //auth/signin
  let content;
  switch (true) {
    case path === "/auth/signin" || path === "/auth/signin.html":
      content = <SignIn />;
      break;
    case path === "/auth/signup" || path === "/auth/signup.html":
      content = <SignUp />;
      break;
    case path.startsWith("/auth-success"):
      content = <AuthSuccess />;
      break;
    case path.startsWith("/auth/forgot-password"):
      content = <ForgotPasswordPage />;
      break;
    case path.startsWith("/auth/reset-password"):
      content = <ResetPasswordPage />;
      break;
    case path === "/dashboard":
      content = <Dashboard />;
      break;
    case path === "/landing":
      content = <Landing />;
      break;
    case path === "/":
      content = <Landing />;
      break;
    default:
      content = <Dashboard />;
  }
  return <ThemeProvider>{content}</ThemeProvider>;
}
