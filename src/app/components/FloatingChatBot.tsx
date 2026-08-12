import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ChatBot } from './ChatBot';
import { LogoutDialog } from './LogoutDialog';
import { MessageCircle, X, Bot, LogOut } from 'lucide-react';
import { useAuth } from './AuthContext';

export function FloatingChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(true);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const { user } = useAuth();

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (hasNewMessage) {
      setHasNewMessage(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 1 }}
      >
        <div className="relative">
          {/* Notification Badge */}
          {hasNewMessage && !isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute -top-2 -right-2 z-10"
            >
              <Badge className="bg-red-500 text-white px-2 py-1 rounded-full text-xs">
                New
              </Badge>
            </motion.div>
          )}
          
          {/* Chat Button */}
          <Button
            onClick={toggleChat}
            className="w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-6 w-6 text-white" />
                </motion.div>
              ) : (
                <motion.div
                  key="chat"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Bot className="h-6 w-6 text-white" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>

          {/* Floating Animation Rings */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-blue-400"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-blue-300"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
        </div>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3, type: "spring" }}
            className="fixed bottom-24 right-6 z-40 w-96 max-w-[90vw]"
          >
            <Card className="shadow-2xl border-0 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <Bot className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Sahaayak</CardTitle>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-blue-100 text-sm">AI Safety Assistant</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {user && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setLogoutDialogOpen(true)}
                        className="text-white hover:bg-red-500/20 h-8 w-8 p-0"
                        title="Logout"
                      >
                        <LogOut className="h-3 w-3" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={toggleChat}
                      className="text-white hover:bg-white/20 h-8 w-8 p-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <div className="overflow-hidden">
                <ChatBot />
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Welcome Message Tooltip */}
      {!isOpen && hasNewMessage && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 2 }}
          className="fixed bottom-20 right-20 z-40 max-w-xs"
        >
          <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 relative">
            <div className="absolute -bottom-2 right-4 w-4 h-4 bg-white border-r border-b border-gray-200 transform rotate-45"></div>
            <div className="flex items-center gap-2 mb-1">
              <Bot className="h-4 w-4 text-blue-600" />
              <span className="font-medium text-sm text-gray-900">Sahaayak here!</span>
            </div>
            <p className="text-xs text-gray-600">
              Need help with safety procedures or emergency guidance? I'm here to assist you! 🤖
            </p>
          </div>
        </motion.div>
      )}

      {/* Logout Dialog */}
      <LogoutDialog 
        open={logoutDialogOpen} 
        onOpenChange={setLogoutDialogOpen} 
      />
    </>
  );
}