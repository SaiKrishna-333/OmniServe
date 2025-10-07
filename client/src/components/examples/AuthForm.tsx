import AuthForm from '../AuthForm';

export default function AuthFormExample() {
  return (
    <div className="p-6 min-h-screen flex items-center justify-center bg-muted/20">
      <AuthForm
        onLogin={(email, password) => console.log('Login:', email, password)}
        onRegister={(name, email, password) => console.log('Register:', name, email, password)}
        onFaceLogin={() => console.log('Face login initiated')}
      />
    </div>
  );
}
