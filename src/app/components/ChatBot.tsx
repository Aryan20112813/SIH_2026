import { useState } from 'react';
import { Bot, Send, Mic, Volume2, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  emotion?: 'supportive' | 'urgent' | 'calm';
}

export function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Namaste! I am Sahaayak, your AI-powered safety assistant. I can help you during emergencies, guide you through safety drills, and answer any questions about disaster preparedness. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
      emotion: 'supportive'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputText),
        sender: 'bot',
        timestamp: new Date(),
        emotion: getResponseEmotion(inputText)
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);

    setInputText('');
  };

  const getBotResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('earthquake')) {
      return 'During an earthquake: DROP to hands and knees, take COVER under a desk/table, and HOLD ON. Stay away from windows and heavy objects. After shaking stops, evacuate calmly via stairs only. Need me to guide you through a drill?';
    }
    if (lowerInput.includes('fire')) {
      return 'Fire safety: Pull the fire alarm, evacuate immediately using stairs, crawl low under smoke, feel doors before opening. Meet at the designated assembly point. Remember: GET OUT, STAY OUT, CALL FOR HELP!';
    }
    if (lowerInput.includes('flood')) {
      return 'Flood safety: Move to higher ground immediately. Avoid walking/driving through flood water. 6 inches can knock you down, 12 inches can carry a car. Turn off utilities if safe to do so. Do you need emergency contact numbers?';
    }
    if (lowerInput.includes('scared') || lowerInput.includes('afraid')) {
      return 'It\'s completely natural to feel scared during emergencies. Take deep breaths with me: inhale for 4 counts, hold for 4, exhale for 4. Remember, you are prepared and capable. I am here to guide you every step of the way. 💙';
    }
    if (lowerInput.includes('drill') || lowerInput.includes('practice')) {
      return 'Great! Regular drills save lives. I can guide you through earthquake, fire, or flood drills. Which would you like to practice? I\'ll give you step-by-step instructions and award points for completion!';
    }
    
    return 'I understand your concern. Emergency preparedness is crucial for everyone\'s safety. Can you tell me more about your specific situation or which type of emergency you\'d like to learn about? I can provide guidance in multiple languages too!';
  };

  const getResponseEmotion = (input: string): 'supportive' | 'urgent' | 'calm' => {
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes('help') || lowerInput.includes('emergency') || lowerInput.includes('scared')) {
      return 'urgent';
    }
    if (lowerInput.includes('scared') || lowerInput.includes('afraid') || lowerInput.includes('worried')) {
      return 'supportive';
    }
    return 'calm';
  };

  const getEmotionColor = (emotion?: string) => {
    switch (emotion) {
      case 'urgent': return 'text-red-600 bg-red-50';
      case 'supportive': return 'text-blue-600 bg-blue-50';
      default: return 'text-green-600 bg-green-50';
    }
  };

  return (
    <Card className="h-96 flex flex-col">
      <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-lg">
        <CardTitle className="flex items-center gap-2">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Bot className="h-6 w-6" />
          </motion.div>
          Sahaayak - Virtual Safety Assistant
          <Badge variant="secondary" className="ml-auto">Online</Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`max-w-[80%] p-3 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-orange-500 text-white rounded-br-none'
                    : `${getEmotionColor(message.emotion)} rounded-bl-none border`
                }`}
              >
                {message.sender === 'bot' && message.emotion && (
                  <div className="flex items-center gap-1 mb-1">
                    {message.emotion === 'supportive' && <Heart className="h-3 w-3" />}
                    <span className="text-xs opacity-70 capitalize">{message.emotion}</span>
                  </div>
                )}
                <p className="text-sm">{message.text}</p>
                <span className="text-xs opacity-70 mt-1 block">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </motion.div>
            </div>
          ))}
        </div>
        
        <div className="border-t p-4">
          <div className="flex gap-2">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about safety procedures, emergency drills..."
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              className="flex-1"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsListening(!isListening)}
              className={isListening ? 'bg-red-100 text-red-600' : ''}
            >
              <Mic className="h-4 w-4" />
            </Button>
            <Button size="icon" onClick={sendMessage}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
            <Volume2 className="h-3 w-3" />
            <span>Voice instructions available in 6+ Indian languages</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}