import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LoginModal } from './components/LoginModal';
import { AuthProvider, useAuth } from './components/AuthContext';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import { ChatBot } from './components/ChatBot';
import { LearningModules } from './components/LearningModules';
import { Games } from './components/Games';
import { AlertsSystem } from './components/AlertsSystem';
import { AdminDashboard } from './components/AdminDashboard';
import { BlockchainCertifications } from './components/BlockchainCertifications';
import { Card, CardContent } from './components/ui/card';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { motion } from 'motion/react';
import { EmergencyContacts } from './components/EmergencyContacts';
import { FloatingChatBot } from './components/FloatingChatBot';
import { Shield, BookOpen, Bell, BarChart3, Award, Play, Users, Star, Globe, Gamepad2, Phone } from 'lucide-react';

function AppContent() {
  const [activeSection, setActiveSection] = useState('home');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const { user } = useAuth();
  const { currentLanguage } = useLanguage();

  // Redirect away from dashboard if user loses admin role or logs out
  useEffect(() => {
    if (activeSection === 'dashboard' && (!user || (user.role !== 'school_admin' && user.role !== 'system_admin'))) {
      setActiveSection('home');
    }
  }, [activeSection, user]);

  // Role-based navigation
  const getNavigationItems = () => {
    const baseItems = [
      { id: 'home', label: 'Home', icon: Shield, roles: ['student', 'school_admin', 'system_admin'] },
      { id: 'learning', label: 'Learn', icon: BookOpen, roles: ['student', 'school_admin', 'system_admin'] },
      { id: 'games', label: 'Games', icon: Gamepad2, roles: ['student', 'school_admin', 'system_admin'] },
      { id: 'alerts', label: 'Alerts', icon: Bell, roles: ['student', 'school_admin', 'system_admin'] },
      { id: 'emergency', label: 'Emergency Contacts', icon: Phone, roles: ['student', 'school_admin', 'system_admin'] },
      { id: 'certifications', label: 'Certificates', icon: Award, roles: ['student', 'school_admin', 'system_admin'] }
    ];

    if (user?.role === 'school_admin' || user?.role === 'system_admin') {
      baseItems.push({ id: 'dashboard', label: 'Dashboard', icon: BarChart3, roles: ['school_admin', 'system_admin'] });
    }

    return user ? baseItems.filter(item => item.roles.includes(user.role)) : baseItems.slice(0, -1);
  };

  const navigationItems = getNavigationItems();

  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Assistant',
      description: 'Multilingual chatbot Sahaayak provides voice-based instructions and emotional support',
      color: 'bg-blue-500'
    },
    {
      icon: '📚',
      title: 'Interactive Learning',
      description: 'Region-specific content covering earthquakes, floods, fires, and cyclones',
      color: 'bg-green-500'
    },
    {
      icon: '🎮',
      title: 'Safety Games Arena',
      description: 'Engaging quiz challenges, memory games, and simulations with leaderboards and achievements',
      color: 'bg-pink-500'
    },
    {
      icon: '🎯',
      title: 'Virtual Drills',
      description: 'Gamified simulations with VR/AR support and competitive scenarios',
      color: 'bg-orange-500'
    },
    {
      icon: '🚨',
      title: 'Real-Time Alerts',
      description: 'GIS-based alerts from NDMA and local authorities with multi-channel notifications',
      color: 'bg-red-500'
    },
    {
      icon: '🏆',
      title: 'Blockchain Certificates',
      description: 'Tamper-proof digital certificates for academic and professional portfolios',
      color: 'bg-yellow-500'
    }
  ];

  const statistics = [
    { value: '15,420', label: 'Students Trained', icon: Users },
    { value: '156', label: 'Schools Connected', icon: BookOpen },
    { value: '8,934', label: 'Certificates Issued', icon: Award },
    { value: '4.8', label: 'Average Rating', icon: Star }
  ];

  const renderContent = () => {
    // Guard: dashboard access handled by useEffect above

    switch (activeSection) {
      case 'learning':
        return <LearningModules />;
      case 'games':
        return <Games />;
      case 'alerts':
        return <AlertsSystem />;
      case 'emergency':
        return <EmergencyContacts />;
      case 'dashboard':
        return <AdminDashboard />;
      case 'certifications':
        return <BlockchainCertifications />;
      default:
        return (
          <div className="space-y-0">
            {/* Meet Sahaayak Section - Matching Figma Design */}
            <section className="py-16 bg-gray-50">
              <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    <div className="bg-blue-100 rounded-3xl p-8 text-center">
                      <div className="flex items-center justify-center mb-6">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                          <div className="text-2xl">🤖</div>
                        </div>
                      </div>
                      <h2 className="text-4xl font-bold text-slate-800 mb-2">Meet Sahaayak</h2>
                      <div className="inline-block bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium mb-6">
                        AI-Powered
                      </div>
                      <p className="text-slate-600 mb-8 leading-relaxed">
                        Your multilingual AI safety companion provides real-time 
                        guidance during emergencies, offers emotional support, 
                        and helps you practice safety procedures. Available 24/7 
                        with voice instructions in Hindi, English, Punjabi, Tamil, 
                        Telugu, Bengali, and Gujarati.
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                          </div>
                          <span>Voice-based instructions</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                          </div>
                          <span>Real-time updates</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                          </div>
                          <span>Emotional support</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                          </div>
                          <span>6+ languages</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <ChatBot />
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Comprehensive Safety Ecosystem - Matching Figma Design */}
            <section className="py-16 bg-gradient-to-br from-blue-500 to-blue-600">
              <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-white mb-4">Comprehensive Safety Ecosystem</h2>
                  <p className="text-blue-100 max-w-2xl mx-auto text-lg">
                    Six integrated modules working together to create the most advanced disaster preparedness platform for Indian educational institutions.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Card className="h-full bg-white hover:shadow-xl transition-all duration-300 rounded-2xl">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-center mb-4">
                            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
                              <div className="text-2xl">{feature.icon}</div>
                            </div>
                          </div>
                          <h3 className="text-xl font-bold mb-3 text-center text-slate-800">{feature.title}</h3>
                          <p className="text-slate-600 leading-relaxed text-center">{feature.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Statistics Section */}
            <section className="py-16 bg-white">
              <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {statistics.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                        <CardContent className="pt-0">
                          <stat.icon className="h-8 w-8 mx-auto mb-3 text-blue-600" />
                          <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                          <div className="text-sm text-muted-foreground">{stat.label}</div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold mb-6">Ready to Build Safer Communities?</h2>
                <p className="text-xl mb-10 text-blue-100 max-w-3xl mx-auto">
                  Join thousands of students, teachers, and institutions already using Sahaayak 
                  to improve their disaster preparedness and emergency response capabilities.
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  {user ? (
                    <>
                      <Button 
                        size="lg" 
                        className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg"
                        onClick={() => setActiveSection('learning')}
                      >
                        Continue Training
                      </Button>
                      {(user.role === 'school_admin' || user.role === 'system_admin') && (
                        <Button 
                          size="lg" 
                          variant="outline" 
                          className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg"
                          onClick={() => setActiveSection('dashboard')}
                        >
                          View Dashboard
                        </Button>
                      )}
                    </>
                  ) : (
                    <>
                      <Button 
                        size="lg" 
                        className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg"
                        onClick={() => setLoginModalOpen(true)}
                      >
                        Start Free Training
                      </Button>
                      <Button 
                        size="lg" 
                        variant="outline" 
                        className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg"
                        onClick={() => setLoginModalOpen(true)}
                      >
                        View Demo
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </section>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onLoginClick={() => setLoginModalOpen(true)} />
      <LoginModal open={loginModalOpen} onOpenChange={setLoginModalOpen} />
      
      {/* Welcome Banner for Logged-in Users */}
      {user && (
        <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white py-3">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">👋</span>
                <div>
                  <span className="font-medium">Welcome back, {user.name}!</span>
                  {user.role === 'system_admin' && (
                    <span className="ml-2 text-green-200">• System Administrator</span>
                  )}
                  {user.role === 'school_admin' && (
                    <span className="ml-2 text-green-200">• {user.institution}</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-white/20 text-white border-white/30">
                  {user.role === 'student' && '🎓 Student'}
                  {user.role === 'school_admin' && '🏫 School Admin'}
                  {user.role === 'system_admin' && '⚡ System Admin'}
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30 flex items-center gap-1">
                  <span>{currentLanguage.flag}</span>
                  <span>{currentLanguage.name}</span>
                </Badge>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Navigation */}
      <nav className="bg-white border-b shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center py-4">
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              {navigationItems.map((item) => (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center gap-2 transition-all ${
                    activeSection === item.id 
                      ? 'bg-blue-500 text-white shadow-md' 
                      : 'hover:bg-gray-200'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {renderContent()}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-8 w-8 text-blue-500" />
                <span className="text-xl font-bold">6Bits</span>
              </div>
              <p className="text-gray-400 mb-4">
                Building safer communities through AI-powered disaster preparedness education.
              </p>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-blue-500" />
                <span className="text-sm">6+ Indian Languages</span>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li>AI Virtual Assistant</li>
                <li>Interactive Learning</li>
                <li>Virtual Drills</li>
                <li>Real-time Alerts</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Documentation</li>
                <li>Training Resources</li>
                <li>Contact Support</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Emergency: 100</li>
                <li>Fire: 101</li>
                <li>Medical: 108</li>
                <li>NDMA Helpline: 1078</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 6Bits. Building safer communities across India. 🇮🇳</p>
          </div>
        </div>
      </footer>

      {/* Floating ChatBot */}
      <FloatingChatBot />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </LanguageProvider>
  );
}