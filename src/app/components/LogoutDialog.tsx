import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { LogOut, User } from 'lucide-react';
import { useAuth } from './AuthContext';

interface LogoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LogoutDialog({ open, onOpenChange }: LogoutDialogProps) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-md">
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <LogOut className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <AlertDialogTitle className="text-left">Confirm Logout</AlertDialogTitle>
              <AlertDialogDescription className="text-left">
                Are you sure you want to log out of your account?
              </AlertDialogDescription>
            </div>
          </div>
        </AlertDialogHeader>
        
        {user && (
          <div className="bg-gray-50 rounded-lg p-4 my-4">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-gray-600" />
              <div>
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-500">{user.email}</p>
                {user.institution && (
                  <p className="text-sm text-gray-500">{user.institution}</p>
                )}
              </div>
            </div>
          </div>
        )}
        
        <AlertDialogFooter className="flex-col-reverse sm:flex-row gap-2">
          <AlertDialogCancel className="mt-2 sm:mt-0">
            Stay Logged In
          </AlertDialogCancel>
          <AlertDialogAction 
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Yes, Log Out
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}