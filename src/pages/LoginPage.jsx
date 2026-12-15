import { Navigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useApp } from "../state/AppContext";

function LoginPage() {
  const { user, login, register } = useApp();
  if (user) return <Navigate to="/" replace />;
  return <AuthForm onLogin={login} onRegister={register} />;
}
export default LoginPage;
