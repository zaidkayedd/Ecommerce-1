'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Heart, MessageSquare, LayoutDashboard, LogOut, LogIn, User } from 'lucide-react';

export function Navigation() {
  const pathname = usePathname();
  const { user, logout, isAuthenticated, isAdmin } = useAuthStore();

  const handleLogout = () => {
    logout();
  };

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-secondary">
            <ShoppingBag className="h-6 w-6" />
            <span>LuxeStore</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/" 
              className={`text-sm font-medium transition-colors hover:text-secondary ${
                isActive('/') ? 'text-secondary' : 'text-muted-foreground'
              }`}
            >
              Home
            </Link>
            <Link 
              href="/products" 
              className={`text-sm font-medium transition-colors hover:text-secondary ${
                isActive('/products') ? 'text-secondary' : 'text-muted-foreground'
              }`}
            >
              Products
            </Link>
            <Link 
              href="/contact" 
              className={`text-sm font-medium transition-colors hover:text-secondary ${
                isActive('/contact') ? 'text-secondary' : 'text-muted-foreground'
              }`}
            >
              Contact
            </Link>
            {isAuthenticated() && (
              <Link 
                href="/favorites" 
                className={`text-sm font-medium transition-colors hover:text-secondary ${
                  isActive('/favorites') ? 'text-secondary' : 'text-muted-foreground'
                }`}
              >
                <span className="flex items-center gap-1">
                  <Heart className="h-4 w-4" />
                  Favorites
                </span>
              </Link>
            )}
            {isAdmin() && (
              <Link 
                href="/admin" 
                className={`text-sm font-medium transition-colors hover:text-secondary ${
                isActive('/admin') ? 'text-secondary' : 'text-muted-foreground'
                }`}
              >
                <span className="flex items-center gap-1">
                  <LayoutDashboard className="h-4 w-4" />
                  Admin
                </span>
              </Link>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
              <User className="h-4 w-4" />
              <span>{user.name || user.email}</span>
            </div>
          )}
          
          {isAuthenticated() ? (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          ) : (
            <Button asChild size="sm" className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
              <Link href="/login">
                <LogIn className="h-4 w-4" />
                Login
              </Link>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
