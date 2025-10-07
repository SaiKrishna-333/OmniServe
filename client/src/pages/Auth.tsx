import AuthForm from "@/components/AuthForm";
import { useLocation } from "wouter";

export default function Auth() {
  const [, setLocation] = useLocation();

  const handleLogin = (email: string, password: string) => {
    console.log('Login:', email, password);
    // todo: remove mock functionality - will connect to real auth endpoint
    setTimeout(() => {
      setLocation('/');
    }, 1000);
  };

  const handleRegister = (name: string, email: string, password: string) => {
    console.log('Register:', name, email, password);
    // todo: remove mock functionality - will connect to real auth endpoint
    setTimeout(() => {
      setLocation('/');
    }, 1000);
  };

  const handleFaceLogin = () => {
    console.log('Face login initiated');
    // todo: remove mock functionality - will implement face recognition
    alert('Face login feature coming soon! This will use face-api.js for biometric authentication.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-chart-3/5 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-2xl">
              O
            </div>
            <span className="font-bold text-3xl">OmniServe</span>
          </div>
          <p className="text-muted-foreground">Welcome back! Sign in to continue</p>
        </div>
        
        <AuthForm
          onLogin={handleLogin}
          onRegister={handleRegister}
          onFaceLogin={handleFaceLogin}
        />
      </div>
    </div>
  );
}
