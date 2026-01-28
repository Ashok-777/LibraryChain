import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, LogOut, Menu, User, Shield, Building2, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { logout, getCurrentUser } from '@/lib/auth';
import { APP_NAME } from '@/constants/config';

export function Navbar() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardPath = () => {
    if (!currentUser) return '/';
    switch (currentUser.role) {
      case 'organization':
        return '/org/dashboard';
      case 'admin':
        return '/admin/dashboard';
      case 'user':
        return '/user/dashboard';
      default:
        return '/';
    }
  };

  const getRoleIcon = () => {
    if (!currentUser) return <User className="size-4" />;
    switch (currentUser.role) {
      case 'organization':
        return <Building2 className="size-4" />;
      case 'admin':
        return <Shield className="size-4" />;
      case 'user':
        return <User className="size-4" />;
      default:
        return <User className="size-4" />;
    }
  };

  const getRoleLabel = () => {
    if (!currentUser) return 'Guest';
    return currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1);
  };

  return (
    <nav className="border-b border-border-default bg-white sticky top-0 z-50 shadow-sm">
      <div className="flex h-16 items-center justify-between px-6">
        <Link to={currentUser ? getDashboardPath() : '/'} className="flex items-center gap-3 group">
          <div className="size-10 bg-primary rounded-lg flex items-center justify-center group-hover:bg-brand transition-colors">
            <BookOpen className="size-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold text-primary">{APP_NAME}</h1>
            <p className="text-xs text-text-muted">Blockchain Library System</p>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="size-9 p-0"
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? (
              <Moon className="size-4" />
            ) : (
              <Sun className="size-4" />
            )}
          </Button>

          {currentUser ? (
            <>
              <Link to={getDashboardPath()}>
                <Button variant="ghost" size="sm">
                  Dashboard
                </Button>
              </Link>
              
              {currentUser.role === 'user' && (
                <Link to="/user/books">
                  <Button variant="ghost" size="sm">
                    Browse Books
                  </Button>
                </Link>
              )}
              
              {currentUser.role === 'admin' && (
                <Link to="/admin/books">
                  <Button variant="ghost" size="sm">
                    Manage Books
                  </Button>
                </Link>
              )}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    {getRoleIcon()}
                    <span className="hidden sm:inline">{currentUser.name}</span>
                    <Menu className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span>{currentUser.name}</span>
                      <span className="text-xs text-text-muted font-normal">{currentUser.email}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem disabled>
                    <span className="text-xs text-text-muted">Role: {getRoleLabel()}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled>
                    <span className="text-xs text-text-muted font-mono">{currentUser.barcode}</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-semantic-error">
                    <LogOut className="size-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Link to="/login">
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                Login
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
