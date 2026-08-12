import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'student' | 'school_admin' | 'system_admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  institution?: string;
  location?: string;
  verified?: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data
const mockUsers: Record<string, User & { password: string }> = {
  'student@example.com': {
    id: '1',
    email: 'student@example.com',
    password: 'student123',
    name: 'Priya Sharma',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616c4f24506?w=150&h=150&fit=crop&crop=face',
    institution: 'Delhi Public School',
    location: 'Delhi',
    verified: true
  },
  'school@example.com': {
    id: '2',
    email: 'school@example.com',
    password: 'school123',
    name: 'Dr. Rajesh Kumar',
    role: 'school_admin',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    institution: 'Delhi Public School',
    location: 'Delhi NCR',
    verified: true
  },
  'admin@example.com': {
    id: '3',
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Sunita Devi',
    role: 'system_admin',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    institution: 'NDMA',
    location: 'National Level',
    verified: true
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = mockUsers[email.toLowerCase()];
    if (mockUser && mockUser.password === password && mockUser.role === role) {
      const { password: _, ...userWithoutPassword } = mockUser;
      setUser(userWithoutPassword);
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}