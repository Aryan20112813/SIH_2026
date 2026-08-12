import { useState } from 'react';
import { LogOut, Menu } from 'lucide-react';
import { Button } from './ui/button';
import { UserProfile } from './UserProfile';
import { LanguageSelector } from './LanguageSelector';
import { LogoutDialog } from './LogoutDialog';
import { useAuth } from './AuthContext';

interface HeaderProps {
  onLoginClick: () => void;
}

export function Header({ onLoginClick }: HeaderProps) {
  const { user } = useAuth();
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  return (
    <header className="bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold tracking-wider">
            6<span className="text-yellow-300">Bits</span>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
        </nav>

        <div className="flex items-center gap-4">
          {/* Language Selector */}
          <LanguageSelector />

          {user ? (
            <div className="flex items-center gap-3">
              <UserProfile />
              <Button 
                onClick={() => setLogoutDialogOpen(true)}
                variant="ghost"
                size="sm"
                className="text-white hover:bg-red-500 hover:text-white transition-colors px-4 py-2 rounded-md"
              >
                <LogOut className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          ) : (
            <>
              <Button 
                variant="ghost" 
                onClick={onLoginClick}
                className="text-white hover:bg-white hover:text-blue-600 font-medium px-6 py-2 rounded-md"
              >
                Login
              </Button>
              <Button 
                onClick={onLoginClick}
                className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-md font-medium"
              >
                Sign Up
              </Button>
            </>
          )}
          
          <Button variant="ghost" size="icon" className="md:hidden text-white">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
      
      {/* Logout Confirmation Dialog */}
      <LogoutDialog 
        open={logoutDialogOpen} 
        onOpenChange={setLogoutDialogOpen} 
      />
    </header>
  );
}