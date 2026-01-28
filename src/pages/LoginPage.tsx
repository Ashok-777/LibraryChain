import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { login } from '@/lib/auth';
import { BookOpen, Building2, Shield, User } from 'lucide-react';
import { APP_NAME } from '@/constants/config';

export function LoginPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const user = login(email, password);

    if (user) {
      toast({
        title: 'Login Successful',
        description: `Welcome back, ${user.name}!`,
      });

      // Redirect based on role
      switch (user.role) {
        case 'organization':
          navigate('/org/dashboard');
          break;
        case 'admin':
          navigate('/admin/dashboard');
          break;
        case 'user':
          navigate('/user/dashboard');
          break;
        default:
          navigate('/');
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Invalid credentials. Please try again.',
      });
    }

    setIsLoading(false);
  };

  const fillDemoCredentials = (role: 'org' | 'admin' | 'user') => {
    switch (role) {
      case 'org':
        setEmail('admin@centraluniv.edu');
        break;
      case 'admin':
        setEmail('sarah.mitchell@centraluniv.edu');
        break;
      case 'user':
        setEmail('emily.chen@student.centraluniv.edu');
        break;
    }
    setPassword('demo');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-bg-elevated via-white to-bg-elevated p-6">
      <div className="absolute inset-0 barcode-pattern opacity-5"></div>
      
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
        {/* Left Side - Branding */}
        <div className="hidden lg:flex flex-col justify-center">
          <Link to="/" className="flex items-center gap-3 mb-8 group">
            <div className="size-14 bg-primary rounded-xl flex items-center justify-center group-hover:bg-brand transition-colors">
              <BookOpen className="size-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-serif font-bold text-primary">{APP_NAME}</h1>
              <p className="text-sm text-text-muted">Blockchain Library System</p>
            </div>
          </Link>
          
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">
            Secure Access for All Roles
          </h2>
          <p className="text-text-subtle mb-8">
            Login with your organization, admin, or user credentials to access 
            the blockchain-secured library management system.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Building2 className="size-5 text-primary" />
              </div>
              <div>
                <div className="font-semibold text-sm mb-1">Organization Access</div>
                <div className="text-sm text-text-subtle">Full system oversight and analytics</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="size-10 bg-brand/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="size-5 text-brand" />
              </div>
              <div>
                <div className="font-semibold text-sm mb-1">Admin Access</div>
                <div className="text-sm text-text-subtle">Book management and user monitoring</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="size-10 bg-emphasis/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <User className="size-5 text-emphasis" />
              </div>
              <div>
                <div className="font-semibold text-sm mb-1">User Access</div>
                <div className="text-sm text-text-subtle">Browse, issue, and manage your books</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <Card className="border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-serif">Login to Your Account</CardTitle>
            <CardDescription>Enter your credentials to access the system</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
                {isLoading ? 'Logging in...' : 'Login'}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-border-default">
              <p className="text-sm text-text-muted mb-3">Quick Demo Access:</p>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fillDemoCredentials('org')}
                  className="text-xs"
                >
                  <Building2 className="size-3 mr-1" />
                  Org
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fillDemoCredentials('admin')}
                  className="text-xs"
                >
                  <Shield className="size-3 mr-1" />
                  Admin
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fillDemoCredentials('user')}
                  className="text-xs"
                >
                  <User className="size-3 mr-1" />
                  User
                </Button>
              </div>
            </div>

            <div className="mt-6 text-center text-sm text-text-muted">
              Don't have an account?{' '}
              <Link to="/register" className="text-brand hover:underline font-semibold">
                Register here
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
