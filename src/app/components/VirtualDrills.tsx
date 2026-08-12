import { useState } from 'react';
import { Play, Trophy, Target, Users, Zap, Timer, Medal, Star, VolumeX } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DrillSession {
  id: string;
  title: string;
  type: 'earthquake' | 'fire' | 'flood' | 'cyclone';
  scenario: string;
  duration: number;
  participants: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  points: number;
  badge?: string;
  image: string;
}

interface GameElement {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
}

const drillSessions: DrillSession[] = [
  {
    id: '1',
    title: 'School Earthquake Drill',
    type: 'earthquake',
    scenario: 'Magnitude 6.2 earthquake during class hours',
    duration: 5,
    participants: 1250,
    difficulty: 'Easy',
    points: 100,
    badge: 'Earthquake Ready',
    image: 'https://images.unsplash.com/photo-1746971518343-21068cb23a57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aHF1YWtlJTIwZHJpbGwlMjBzaW11bGF0aW9ufGVufDF8fHx8MTc1Nzc2MDI3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '2',
    title: 'Office Fire Evacuation',
    type: 'fire',
    scenario: 'Fire on 3rd floor of multi-story building',
    duration: 8,
    participants: 890,
    difficulty: 'Medium',
    points: 150,
    badge: 'Fire Safety Expert',
    image: 'https://images.unsplash.com/photo-1627257062083-0b09fafdeed5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwc2FmZXR5JTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc1NzY5ODI1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '3',
    title: 'Flood Response Simulation',
    type: 'flood',
    scenario: 'Flash flood warning in urban area',
    duration: 12,
    participants: 670,
    difficulty: 'Hard',
    points: 200,
    badge: 'Flood Hero',
    image: 'https://images.unsplash.com/photo-1705829512777-a1c874e41763?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9vZCUyMGRpc2FzdGVyJTIwcHJlcGFyZWRuZXNzfGVufDF8fHx8MTc1Nzc2MDI3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

const gameElements: GameElement[] = [
  { id: '1', name: 'Points System', description: 'Earn points for quick decisions', icon: Star, color: 'text-yellow-500' },
  { id: '2', name: 'Leaderboards', description: 'Compete with peers', icon: Trophy, color: 'text-orange-500' },
  { id: '3', name: 'Achievement Badges', description: 'Unlock safety certificates', icon: Medal, color: 'text-purple-500' },
  { id: '4', name: 'Team Challenges', description: 'Group drill competitions', icon: Users, color: 'text-blue-500' }
];

export function VirtualDrills() {
  const [activeDrill, setActiveDrill] = useState<DrillSession | null>(null);
  const [drillInProgress, setDrillInProgress] = useState(false);
  const [timer, setTimer] = useState(0);
  const [score, setScore] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const drillSteps = [
    { id: 1, instruction: 'Stay calm and assess the situation', duration: 3 },
    { id: 2, instruction: 'Follow the drop, cover, and hold procedure', duration: 5 },
    { id: 3, instruction: 'Wait for shaking to stop completely', duration: 4 },
    { id: 4, instruction: 'Evacuate using stairs only - no elevators', duration: 8 },
    { id: 5, instruction: 'Proceed to designated assembly point', duration: 6 }
  ];

  const startDrill = (drill: DrillSession) => {
    setActiveDrill(drill);
    setDrillInProgress(true);
    setTimer(0);
    setScore(0);
    setCurrentStep(0);

    // Simulate drill progression
    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
      setCurrentStep(prev => {
        if (prev < drillSteps.length - 1) {
          return prev + 1;
        } else {
          setDrillInProgress(false);
          setScore(drill.points);
          clearInterval(interval);
          return prev;
        }
      });
    }, 3000);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'earthquake': return 'bg-orange-500';
      case 'fire': return 'bg-red-500';
      case 'flood': return 'bg-blue-500';
      case 'cyclone': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Virtual Drills & Gamification</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Practice emergency scenarios in a safe environment. Build muscle memory through 
          immersive simulations and compete with peers to improve your response time.
        </p>
      </div>

      {/* Gamification Elements */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {gameElements.map((element) => (
          <Card key={element.id} className="text-center">
            <CardContent className="pt-6">
              <element.icon className={`h-8 w-8 mx-auto mb-2 ${element.color}`} />
              <h3 className="font-semibold">{element.name}</h3>
              <p className="text-sm text-muted-foreground">{element.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Drill Interface */}
      <AnimatePresence>
        {drillInProgress && activeDrill && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          >
            <Card className="w-full max-w-2xl mx-4">
              <CardHeader className={`text-white ${getTypeColor(activeDrill.type)}`}>
                <CardTitle className="flex items-center justify-between">
                  <span>{activeDrill.title}</span>
                  <div className="flex items-center gap-2">
                    <Timer className="h-5 w-5" />
                    <span>{timer}s</span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">Step {currentStep + 1} of {drillSteps.length}</h3>
                  <p className="text-lg">{drillSteps[currentStep]?.instruction}</p>
                </div>

                <Progress value={(currentStep / drillSteps.length) * 100} className="h-3 mb-6" />

                <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                  <VolumeX className="h-4 w-4" />
                  <span>Audio instructions available</span>
                </div>

                <Button 
                  variant="destructive" 
                  onClick={() => setDrillInProgress(false)}
                  className="mt-4"
                >
                  Stop Drill
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drill Sessions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drillSessions.map((drill) => (
          <motion.div key={drill.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow">
              <div className="relative">
                <ImageWithFallback
                  src={drill.image}
                  alt={drill.title}
                  className="w-full h-48 object-cover"
                />
                <Badge className={`absolute top-2 right-2 ${getDifficultyColor(drill.difficulty)}`}>
                  {drill.difficulty}
                </Badge>
                <div className={`absolute top-2 left-2 px-2 py-1 rounded text-white text-xs font-medium ${getTypeColor(drill.type)}`}>
                  {drill.type.toUpperCase()}
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">{drill.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{drill.scenario}</p>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Timer className="h-4 w-4" />
                    {drill.duration} min
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {drill.participants}
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="h-4 w-4 text-yellow-500" />
                    {drill.points} pts
                  </div>
                </div>

                {drill.badge && (
                  <div className="flex items-center gap-2 mb-4">
                    <Medal className="h-4 w-4 text-purple-500" />
                    <span className="text-sm font-medium">Badge: {drill.badge}</span>
                  </div>
                )}

                <Button 
                  className="w-full" 
                  onClick={() => startDrill(drill)}
                  disabled={drillInProgress}
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Drill
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Leaderboard Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            Weekly Leaderboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { rank: 1, name: 'Priya Sharma', school: 'Delhi Public School', points: 2450, badge: '🏆' },
              { rank: 2, name: 'Arjun Patel', school: 'Kendriya Vidyalaya', points: 2380, badge: '🥈' },
              { rank: 3, name: 'Sneha Reddy', school: 'DAV Public School', points: 2320, badge: '🥉' },
              { rank: 4, name: 'Rahul Singh', school: 'Modern School', points: 2190, badge: '' },
              { rank: 5, name: 'Ananya Nair', school: 'St. Josephs School', points: 2150, badge: '' }
            ].map((entry) => (
              <div key={entry.rank} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{entry.badge || entry.rank}</span>
                  <div>
                    <div className="font-semibold">{entry.name}</div>
                    <div className="text-sm text-muted-foreground">{entry.school}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-orange-600">{entry.points} pts</div>
                  <div className="text-sm text-muted-foreground">This week</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* VR/AR Support */}
      <Card className="bg-gradient-to-r from-purple-500 to-blue-600 text-white">
        
      </Card>

      {/* Success Modal */}
      <AnimatePresence>
        {score > 0 && !drillInProgress && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setScore(0)}
          >
            <Card className="w-full max-w-md mx-4 text-center">
              <CardContent className="p-8">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, repeat: 3 }}
                >
                  <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">Drill Complete!</h3>
                <p className="text-muted-foreground mb-4">
                  You've earned {score} points and completed the {activeDrill?.title} successfully!
                </p>
                <Button onClick={() => setScore(0)}>Continue</Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}