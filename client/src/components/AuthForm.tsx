import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ScanFace, Eye, EyeOff, Sparkles } from "lucide-react";

interface AuthFormProps {
  onLogin?: (email: string, password: string) => void;
  onRegister?: (name: string, email: string, password: string) => void;
  onFaceLogin?: () => void;
}

export default function AuthForm({ onLogin, onRegister, onFaceLogin }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login:', loginData);
    onLogin?.(loginData.email, loginData.password);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Register:', registerData);
    onRegister?.(registerData.name, registerData.email, registerData.password);
  };

  return (
    <Card className="w-full max-w-md mx-auto p-8 border-0 bg-card/80 backdrop-blur-xl shadow-2xl">
      <Tabs defaultValue="login" className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-12 bg-muted/50">
          <TabsTrigger value="login" data-testid="tab-login" className="text-base">Sign In</TabsTrigger>
          <TabsTrigger value="register" data-testid="tab-register" className="text-base">Sign Up</TabsTrigger>
        </TabsList>

        <TabsContent value="login" className="space-y-6 mt-6">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="login-email" className="text-base">Email Address</Label>
              <Input
                id="login-email"
                type="email"
                placeholder="your@email.com"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                className="h-12 text-base bg-muted/30"
                data-testid="input-login-email"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="login-password" className="text-base">Password</Label>
              <div className="relative">
                <Input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="h-12 text-base pr-12 bg-muted/30"
                  data-testid="input-login-password"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-12"
                  onClick={() => setShowPassword(!showPassword)}
                  data-testid="button-toggle-password"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </Button>
              </div>
            </div>

            <Button type="submit" className="w-full h-12 text-base bg-gradient-to-r from-primary to-chart-3 shadow-lg shadow-primary/25" data-testid="button-login-submit">
              Sign In
            </Button>
          </form>

          <div className="relative">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-3 text-sm text-muted-foreground">
              or continue with
            </span>
          </div>

          <Button
            variant="outline"
            className="w-full h-12 text-base bg-gradient-to-br from-chart-3/10 to-primary/10 border-primary/20 hover:border-primary/40"
            onClick={() => {
              console.log('Face login clicked');
              onFaceLogin?.();
            }}
            data-testid="button-face-login"
          >
            <ScanFace className="w-5 h-5 mr-2" />
            Face Login
            <Sparkles className="w-4 h-4 ml-2 text-primary" />
          </Button>
        </TabsContent>

        <TabsContent value="register" className="space-y-6 mt-6">
          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="register-name" className="text-base">Full Name</Label>
              <Input
                id="register-name"
                type="text"
                placeholder="John Doe"
                value={registerData.name}
                onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                className="h-12 text-base bg-muted/30"
                data-testid="input-register-name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-email" className="text-base">Email Address</Label>
              <Input
                id="register-email"
                type="email"
                placeholder="your@email.com"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                className="h-12 text-base bg-muted/30"
                data-testid="input-register-email"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="register-password" className="text-base">Password</Label>
              <Input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                className="h-12 text-base bg-muted/30"
                data-testid="input-register-password"
                required
              />
            </div>

            <Button type="submit" className="w-full h-12 text-base bg-gradient-to-r from-primary to-chart-3 shadow-lg shadow-primary/25" data-testid="button-register-submit">
              Create Account
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
