import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { User, GraduationCap, Shield, Mail, Lock, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth, UserRole } from './AuthContext';

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginModal({ open, onOpenChange }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState<UserRole>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();

  const userTypes = [
    {
      id: 'student' as UserRole,
      label: 'Student/Person',
      icon: User,
      color: 'bg-blue-500',
      description: 'Access learning modules, virtual drills, and safety certifications',
      demoCredentials: { email: 'student@example.com', password: 'student123' }
    },
    {
      id: 'school_admin' as UserRole,
      label: 'School Admin',
      icon: GraduationCap,
      color: 'bg-green-500',
      description: 'Manage students, track progress, and coordinate safety programs',
      demoCredentials: { email: 'school@example.com', password: 'school123' }
    },
    {
      id: 'system_admin' as UserRole,
      label: 'System Admin',
      icon: Shield,
      color: 'bg-purple-500',
      description: 'Full system access, analytics dashboard, and institutional management',
      demoCredentials: { email: 'admin@example.com', password: 'admin123' }
    }
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const success = await login(email, password, activeTab);
    if (success) {
      onOpenChange(false);
      setEmail('');
      setPassword('');
      setError('');
    } else {
      setError('Invalid credentials. Please check your email, password, and selected role.');
    }
  };

  const fillDemoCredentials = () => {
    const selectedType = userTypes.find(type => type.id === activeTab);
    if (selectedType) {
      setEmail(selectedType.demoCredentials.email);
      setPassword(selectedType.demoCredentials.password);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">Welcome to 6Bits</DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Sign in to access your AI-powered safety assistant and disaster preparedness platform
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* User Type Selection */}
          <div>
            <Label className="text-base font-semibold mb-4 block">Select Your Role</Label>
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as UserRole)}>
              <TabsList className="grid w-full grid-cols-3">
                {userTypes.map((type) => (
                  <TabsTrigger key={type.id} value={type.id} className="text-xs">
                    <type.icon className="h-4 w-4 mr-1" />
                    <span className="hidden sm:inline">{type.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {userTypes.map((type) => (
                <TabsContent key={type.id} value={type.id} className="mt-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="border-2 border-gray-100">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${type.color} text-white`}>
                            <type.icon className="h-5 w-5" />
                          </div>
                          {type.label}
                          <Badge variant="outline" className="ml-auto">Selected</Badge>
                        </CardTitle>
                        <CardDescription>{type.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Login Form */}
          <Card>
            <CardHeader>
              <CardTitle>Sign In</CardTitle>
              <CardDescription>
                Enter your credentials to access your account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="pl-10"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="pl-10 pr-10"
                      disabled={isLoading}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>

              {/* Demo Credentials */}
              <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Demo Account Available</span>
                </div>
                <p className="text-sm text-blue-700 mb-3">
                  Try the platform with pre-configured demo credentials for {userTypes.find(t => t.id === activeTab)?.label}:
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="font-medium">Email:</span><br />
                    <code className="bg-white px-2 py-1 rounded">
                      {userTypes.find(t => t.id === activeTab)?.demoCredentials.email}
                    </code>
                  </div>
                  <div>
                    <span className="font-medium">Password:</span><br />
                    <code className="bg-white px-2 py-1 rounded">
                      {userTypes.find(t => t.id === activeTab)?.demoCredentials.password}
                    </code>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={fillDemoCredentials}
                  className="w-full mt-3 text-blue-700 border-blue-300 hover:bg-blue-100"
                >
                  Use Demo Credentials
                </Button>
              </div>

              {/* Registration Link */}
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  New to Sahaayak?{' '}
                  <Button variant="link" className="p-0 h-auto font-normal text-blue-600">
                    Create an account
                  </Button>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Features by Role */}
          <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-800">
                What you'll get as {userTypes.find(t => t.id === activeTab)?.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeTab === 'student' && (
                  <>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Interactive learning modules</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Virtual safety drills</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>AI-powered assistance</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Digital certificates</span>
                    </div>
                  </>
                )}
                {activeTab === 'school_admin' && (
                  <>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Student progress tracking</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Institutional dashboard</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Emergency alerts management</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Safety reports generation</span>
                    </div>
                  </>
                )}
                {activeTab === 'system_admin' && (
                  <>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Full system analytics</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Multi-institutional oversight</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Regional risk management</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Policy and compliance tools</span>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}