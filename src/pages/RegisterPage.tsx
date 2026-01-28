import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Building2, Shield, User } from 'lucide-react';
import { APP_NAME } from '@/constants/config';

export function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-bg-elevated via-white to-bg-elevated p-6">
      <div className="absolute inset-0 barcode-pattern opacity-5"></div>
      
      <div className="w-full max-w-4xl relative">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
            <div className="size-14 bg-primary rounded-xl flex items-center justify-center group-hover:bg-brand transition-colors">
              <BookOpen className="size-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-serif font-bold text-primary">{APP_NAME}</h1>
              <p className="text-sm text-text-muted">Blockchain Library System</p>
            </div>
          </Link>
          
          <h2 className="text-3xl font-serif font-bold text-primary mb-2">
            Choose Your Registration Type
          </h2>
          <p className="text-text-subtle">
            Select the appropriate registration path based on your role
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="size-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="size-7 text-primary" />
              </div>
              <CardTitle className="text-xl font-serif">Organization</CardTitle>
              <CardDescription>University / Public Library Network</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-text-subtle mb-6">
                Register your institution to start managing library operations. 
                Must be registered first before adding admins and users.
              </p>
              <Button className="w-full bg-primary hover:bg-primary/90" disabled>
                Register Organization
                <span className="ml-2 text-xs">(Demo)</span>
              </Button>
              <p className="text-xs text-text-muted mt-3 text-center">
                Requires institutional verification
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-brand transition-colors">
            <CardHeader>
              <div className="size-14 bg-brand/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="size-7 text-brand" />
              </div>
              <CardTitle className="text-xl font-serif">Admin</CardTitle>
              <CardDescription>Librarian / Department Head</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-text-subtle mb-6">
                Register as library admin to manage books and users. 
                Requires organization to be registered first.
              </p>
              <Button className="w-full bg-brand hover:bg-brand/90" disabled>
                Register Admin
                <span className="ml-2 text-xs">(Demo)</span>
              </Button>
              <p className="text-xs text-text-muted mt-3 text-center">
                Organization ID required
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-emphasis transition-colors">
            <CardHeader>
              <div className="size-14 bg-emphasis/10 rounded-lg flex items-center justify-center mb-4">
                <User className="size-7 text-emphasis" />
              </div>
              <CardTitle className="text-xl font-serif">User</CardTitle>
              <CardDescription>Student / Library Member</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-text-subtle mb-6">
                Register as library member to issue and manage books. 
                Requires admin approval and organization setup.
              </p>
              <Button className="w-full bg-emphasis hover:bg-emphasis/90" disabled>
                Register User
                <span className="ml-2 text-xs">(Demo)</span>
              </Button>
              <p className="text-xs text-text-muted mt-3 text-center">
                Admin authorization required
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 p-6 bg-brand/5 border border-brand/20 rounded-lg">
          <h3 className="font-semibold text-primary mb-2">Registration Flow:</h3>
          <div className="flex items-center gap-3 text-sm text-text-subtle flex-wrap">
            <div className="flex items-center gap-2">
              <div className="size-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">1</div>
              <span>Organization registers</span>
            </div>
            <div className="text-text-muted">→</div>
            <div className="flex items-center gap-2">
              <div className="size-8 bg-brand rounded-full flex items-center justify-center text-white text-xs font-bold">2</div>
              <span>Admins register under organization</span>
            </div>
            <div className="text-text-muted">→</div>
            <div className="flex items-center gap-2">
              <div className="size-8 bg-emphasis rounded-full flex items-center justify-center text-white text-xs font-bold">3</div>
              <span>Users register under admin</span>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-text-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-brand hover:underline font-semibold">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
