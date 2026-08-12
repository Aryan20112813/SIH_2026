import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Trophy, 
  Star, 
  Timer, 
  Target, 
  Zap, 
  CheckCircle, 
  XCircle, 
  RotateCcw, 
  Play,
  Users,
  Award,
  Clock,
  Shield,
  AlertTriangle,
  Flame,
  Droplets,
  Wind
} from 'lucide-react';
import { useAuth } from './AuthContext';

interface GameStats {
  score: number;
  level: number;
  streak: number;
  timeRemaining: number;
  correctAnswers: number;
  totalQuestions: number;
}

interface LeaderboardEntry {
  name: string;
  score: number;
  level: number;
  time: string;
  avatar?: string;
}

const quizQuestions = [
  {
    category: 'Earthquake',
    question: 'What should you do first during an earthquake?',
    options: ['Run outside immediately', 'Drop, Cover, and Hold On', 'Stand in a doorway', 'Look for falling objects'],
    correct: 1,
    explanation: 'Drop to hands and knees, take cover under a desk or table, and hold on until shaking stops.',
    points: 10
  },
  {
    category: 'Fire Safety',
    question: 'How low should you crawl to avoid smoke during a fire?',
    options: ['Waist height', 'Knee height', 'As low as possible', 'Standing upright'],
    correct: 2,
    explanation: 'Crawl as low as possible because smoke and toxic gases rise, leaving cleaner air near the floor.',
    points: 15
  },
  {
    category: 'Flood',
    question: 'How much moving water can knock you down?',
    options: ['1 foot deep', '6 inches deep', '2 feet deep', '3 feet deep'],
    correct: 1,
    explanation: 'Just 6 inches of moving water can knock you down, and 12 inches can carry away a vehicle.',
    points: 20
  },
  {
    category: 'Cyclone',
    question: 'Where is the safest place during a cyclone?',
    options: ['Near windows', 'Interior room on lowest floor', 'Top floor', 'Outside under a tree'],
    correct: 1,
    explanation: 'Stay in an interior room on the lowest floor, away from windows and exterior walls.',
    points: 15
  }
];

const memoryCards = [
  { id: 1, icon: '🔥', label: 'Fire Extinguisher', category: 'fire' },
  { id: 2, icon: '🚪', label: 'Emergency Exit', category: 'evacuation' },
  { id: 3, icon: '🏥', label: 'First Aid Kit', category: 'medical' },
  { id: 4, icon: '📱', label: 'Emergency Phone', category: 'communication' },
  { id: 5, icon: '💡', label: 'Emergency Light', category: 'power' },
  { id: 6, icon: '🔔', label: 'Alarm Bell', category: 'alert' },
  { id: 7, icon: '🚰', label: 'Water Source', category: 'survival' },
  { id: 8, icon: '🧯', label: 'Fire Blanket', category: 'fire' }
];

export function Games() {
  const { user } = useAuth();
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [gameStats, setGameStats] = useState<GameStats>({
    score: 0,
    level: 1,
    streak: 0,
    timeRemaining: 60,
    correctAnswers: 0,
    totalQuestions: 0
  });

  // Quiz Game State
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Memory Game State
  const [memoryGameCards, setMemoryGameCards] = useState<any[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<number[]>([]);
  const [memoryMoves, setMemoryMoves] = useState(0);

  // Timer Effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (activeGame === 'quiz' && gameStats.timeRemaining > 0 && !quizCompleted) {
      timer = setInterval(() => {
        setGameStats(prev => ({
          ...prev,
          timeRemaining: prev.timeRemaining - 1
        }));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [activeGame, gameStats.timeRemaining, quizCompleted]);

  // Initialize Memory Game
  const initializeMemoryGame = () => {
    const shuffledCards = [...memoryCards, ...memoryCards]
      .sort(() => Math.random() - 0.5)
      .map((card, index) => ({
        ...card,
        uniqueId: index,
        isFlipped: false,
        isMatched: false
      }));
    setMemoryGameCards(shuffledCards);
    setFlippedCards([]);
    setMatchedCards([]);
    setMemoryMoves(0);
  };

  const startQuizGame = () => {
    setActiveGame('quiz');
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setQuizCompleted(false);
    setGameStats({
      score: 0,
      level: 1,
      streak: 0,
      timeRemaining: 60,
      correctAnswers: 0,
      totalQuestions: 0
    });
  };

  const startMemoryGame = () => {
    setActiveGame('memory');
    initializeMemoryGame();
  };

  const handleQuizAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    const isCorrect = answerIndex === quizQuestions[currentQuestion].correct;
    const points = quizQuestions[currentQuestion].points;
    
    setGameStats(prev => ({
      ...prev,
      score: isCorrect ? prev.score + points : prev.score,
      streak: isCorrect ? prev.streak + 1 : 0,
      correctAnswers: isCorrect ? prev.correctAnswers + 1 : prev.correctAnswers,
      totalQuestions: prev.totalQuestions + 1
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleMemoryCardClick = (cardIndex: number) => {
    if (flippedCards.length === 2 || flippedCards.includes(cardIndex) || matchedCards.includes(cardIndex)) {
      return;
    }

    const newFlippedCards = [...flippedCards, cardIndex];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMemoryMoves(memoryMoves + 1);
      const [first, second] = newFlippedCards;
      if (memoryGameCards[first].id === memoryGameCards[second].id) {
        setMatchedCards([...matchedCards, first, second]);
        setFlippedCards([]);
      } else {
        setTimeout(() => setFlippedCards([]), 1000);
      }
    }
  };

  const mockLeaderboard: LeaderboardEntry[] = [
    { name: 'Arjun Patel', score: 850, level: 8, time: '2 min ago', avatar: '👦' },
    { name: 'Priya Singh', score: 720, level: 6, time: '5 min ago', avatar: '👧' },
    { name: 'Karthik Kumar', score: 680, level: 5, time: '10 min ago', avatar: '👦' },
    { name: 'Sneha Reddy', score: 620, level: 5, time: '15 min ago', avatar: '👧' },
    { name: 'Rohan Sharma', score: 580, level: 4, time: '30 min ago', avatar: '👦' }
  ];

  const gamesList = [
    {
      id: 'quiz',
      title: 'Safety Quiz Challenge',
      description: 'Test your disaster preparedness knowledge with timed quizzes',
      icon: '🧠',
      color: 'bg-blue-500',
      players: '1.2k',
      difficulty: 'Medium',
      time: '5-10 min'
    },
    {
      id: 'memory',
      title: 'Emergency Kit Memory',
      description: 'Match emergency items and learn what to keep in your safety kit',
      icon: '🧩',
      color: 'bg-green-500',
      players: '890',
      difficulty: 'Easy',
      time: '3-5 min'
    },
    {
      id: 'simulation',
      title: 'Disaster Simulation',
      description: 'Navigate through realistic disaster scenarios and make quick decisions',
      icon: '🌪️',
      color: 'bg-orange-500',
      players: '1.5k',
      difficulty: 'Hard',
      time: '10-15 min'
    },
    {
      id: 'puzzle',
      title: 'Evacuation Route Puzzle',
      description: 'Solve evacuation route puzzles for different building layouts',
      icon: '🧭',
      color: 'bg-purple-500',
      players: '670',
      difficulty: 'Medium',
      time: '5-8 min'
    }
  ];

  if (activeGame === 'quiz') {
    return (
      <div className="space-y-6">
        {/* Quiz Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setActiveGame(null)}>
            ← Back to Games
          </Button>
          <div className="flex items-center gap-4">
            <Badge className="bg-blue-100 text-blue-800">
              <Trophy className="h-4 w-4 mr-1" />
              Score: {gameStats.score}
            </Badge>
            <Badge className="bg-orange-100 text-orange-800">
              <Clock className="h-4 w-4 mr-1" />
              {gameStats.timeRemaining}s
            </Badge>
          </div>
        </div>

        {!quizCompleted ? (
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge className="bg-gray-100 text-gray-800">
                  Question {currentQuestion + 1} of {quizQuestions.length}
                </Badge>
                <Badge className={`${quizQuestions[currentQuestion].category === 'Earthquake' ? 'bg-red-100 text-red-800' :
                  quizQuestions[currentQuestion].category === 'Fire Safety' ? 'bg-orange-100 text-orange-800' :
                  quizQuestions[currentQuestion].category === 'Flood' ? 'bg-blue-100 text-blue-800' :
                  'bg-purple-100 text-purple-800'}`}>
                  {quizQuestions[currentQuestion].category}
                </Badge>
              </div>
              <Progress value={(currentQuestion / quizQuestions.length) * 100} className="h-2" />
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-xl mb-4">{quizQuestions[currentQuestion].question}</h3>
                <div className="grid gap-3">
                  {quizQuestions[currentQuestion].options.map((option, index) => (
                    <Button
                      key={index}
                      variant={
                        selectedAnswer === null ? "outline" :
                        index === quizQuestions[currentQuestion].correct ? "default" :
                        selectedAnswer === index ? "destructive" : "outline"
                      }
                      className={`text-left justify-start h-auto p-4 ${
                        selectedAnswer !== null && index === quizQuestions[currentQuestion].correct 
                          ? 'bg-green-500 text-white' : ''
                      }`}
                      onClick={() => handleQuizAnswer(index)}
                      disabled={selectedAnswer !== null}
                    >
                      <span className="mr-3 font-bold">{String.fromCharCode(65 + index)}</span>
                      {option}
                      {selectedAnswer !== null && index === quizQuestions[currentQuestion].correct && (
                        <CheckCircle className="ml-auto h-5 w-5" />
                      )}
                      {selectedAnswer === index && index !== quizQuestions[currentQuestion].correct && (
                        <XCircle className="ml-auto h-5 w-5" />
                      )}
                    </Button>
                  ))}
                </div>
              </div>

              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-blue-50 rounded-lg border border-blue-200"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-blue-600">💡</div>
                    <div>
                      <h4 className="font-medium text-blue-800 mb-2">Explanation</h4>
                      <p className="text-blue-700 text-sm">{quizQuestions[currentQuestion].explanation}</p>
                    </div>
                  </div>
                  <Button 
                    onClick={nextQuestion}
                    className="mt-4 w-full"
                  >
                    {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <Card className="max-w-md mx-auto">
              <CardContent className="pt-8 pb-8">
                <div className="text-6xl mb-4">🏆</div>
                <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
                <div className="space-y-3">
                  <div className="text-3xl font-bold text-orange-600">{gameStats.score} Points</div>
                  <div className="text-sm text-muted-foreground">
                    {gameStats.correctAnswers} out of {quizQuestions.length} correct
                  </div>
                  <Progress value={(gameStats.correctAnswers / quizQuestions.length) * 100} className="h-3" />
                </div>
                <div className="flex gap-3 mt-6">
                  <Button onClick={startQuizGame} className="flex-1">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Play Again
                  </Button>
                  <Button variant="outline" onClick={() => setActiveGame(null)} className="flex-1">
                    Choose Game
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    );
  }

  if (activeGame === 'memory') {
    const isCompleted = matchedCards.length === memoryGameCards.length;
    
    return (
      <div className="space-y-6">
        {/* Memory Game Header */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setActiveGame(null)}>
            ← Back to Games
          </Button>
          <div className="flex items-center gap-4">
            <Badge className="bg-green-100 text-green-800">
              <Target className="h-4 w-4 mr-1" />
              Moves: {memoryMoves}
            </Badge>
            <Badge className="bg-blue-100 text-blue-800">
              Matched: {matchedCards.length / 2} / {memoryCards.length}
            </Badge>
          </div>
        </div>

        {!isCompleted ? (
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-4 gap-4">
              {memoryGameCards.map((card, index) => (
                <motion.div
                  key={card.uniqueId}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Card 
                    className={`aspect-square cursor-pointer transition-all ${
                      flippedCards.includes(index) || matchedCards.includes(index) 
                        ? 'bg-blue-50 border-blue-300' 
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                    onClick={() => handleMemoryCardClick(index)}
                  >
                    <CardContent className="flex items-center justify-center h-full p-2">
                      {flippedCards.includes(index) || matchedCards.includes(index) ? (
                        <div className="text-center">
                          <div className="text-2xl mb-1">{card.icon}</div>
                          <div className="text-xs font-medium">{card.label}</div>
                        </div>
                      ) : (
                        <div className="text-2xl">❓</div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <Card className="max-w-md mx-auto">
              <CardContent className="pt-8 pb-8">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold mb-2">Perfect Match!</h2>
                <div className="space-y-3">
                  <div className="text-xl">Completed in <span className="font-bold text-green-600">{memoryMoves} moves</span></div>
                  <div className="text-sm text-muted-foreground">
                    You've learned all the essential emergency items!
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button onClick={startMemoryGame} className="flex-1">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Play Again
                  </Button>
                  <Button variant="outline" onClick={() => setActiveGame(null)} className="flex-1">
                    Choose Game
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Games Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Gamepad2 className="h-8 w-8 text-orange-600" />
          <h1 className="text-3xl font-bold">Safety Games Arena</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Learn disaster preparedness through interactive games! Compete with friends, 
          earn points, and build essential safety skills while having fun.
        </p>
        {user && (
          <div className="flex items-center justify-center gap-4">
            <Badge className="bg-orange-100 text-orange-800">
              <Trophy className="h-4 w-4 mr-1" />
              Level {Math.floor(Math.random() * 10) + 1}
            </Badge>
            <Badge className="bg-green-100 text-green-800">
              <Star className="h-4 w-4 mr-1" />
              {Math.floor(Math.random() * 1000) + 100} XP
            </Badge>
          </div>
        )}
      </div>

      <Tabs defaultValue="games" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="games">🎮 Games</TabsTrigger>
          <TabsTrigger value="leaderboard">🏆 Leaderboard</TabsTrigger>
          <TabsTrigger value="achievements">🏅 Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="games" className="space-y-6">
          {/* Featured Games */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gamesList.map((game, index) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="h-full hover:shadow-lg transition-all cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 ${game.color} rounded-lg flex items-center justify-center text-2xl`}>
                          {game.icon}
                        </div>
                        <div>
                          <CardTitle className="text-lg">{game.title}</CardTitle>
                          <CardDescription className="mt-1">{game.description}</CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {game.players} players
                      </div>
                      <div className="flex items-center gap-1">
                        <Timer className="h-4 w-4" />
                        {game.time}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {game.difficulty}
                      </Badge>
                    </div>
                    
                    <Button 
                      className="w-full" 
                      onClick={() => {
                        if (game.id === 'quiz') startQuizGame();
                        else if (game.id === 'memory') startMemoryGame();
                        else {
                          // Placeholder for other games
                          alert('Coming Soon! This game is under development.');
                        }
                      }}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Play Now
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Game Categories */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <Shield className="h-5 w-5" />, label: 'Earthquake', color: 'bg-red-100 text-red-700' },
              { icon: <Flame className="h-5 w-5" />, label: 'Fire Safety', color: 'bg-orange-100 text-orange-700' },
              { icon: <Droplets className="h-5 w-5" />, label: 'Flood', color: 'bg-blue-100 text-blue-700' },
              { icon: <Wind className="h-5 w-5" />, label: 'Cyclone', color: 'bg-purple-100 text-purple-700' }
            ].map((category, index) => (
              <Card key={index} className="text-center p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className={`w-10 h-10 ${category.color} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                  {category.icon}
                </div>
                <div className="font-medium text-sm">{category.label}</div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-600" />
                Weekly Leaderboard
              </CardTitle>
              <CardDescription>Top players this week across all safety games</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockLeaderboard.map((entry, index) => (
                  <div key={index} className={`flex items-center gap-4 p-4 rounded-lg ${
                    index === 0 ? 'bg-yellow-50 border border-yellow-200' :
                    index === 1 ? 'bg-gray-50 border border-gray-200' :
                    index === 2 ? 'bg-orange-50 border border-orange-200' :
                    'bg-white border border-gray-100'
                  }`}>
                    <div className="text-2xl">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`}
                    </div>
                    <div className="text-2xl">{entry.avatar}</div>
                    <div className="flex-1">
                      <div className="font-medium">{entry.name}</div>
                      <div className="text-sm text-muted-foreground">Level {entry.level} • {entry.time}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{entry.score.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">points</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🎯', title: 'Quiz Master', description: 'Complete 10 safety quizzes', progress: 7, total: 10, unlocked: false },
              { icon: '🧠', title: 'Memory Champion', description: 'Complete memory game in under 15 moves', progress: 1, total: 1, unlocked: true },
              { icon: '⚡', title: 'Speed Learner', description: 'Answer 5 questions correctly in under 30s', progress: 3, total: 5, unlocked: false },
              { icon: '🔥', title: 'Fire Safety Expert', description: 'Master all fire safety modules', progress: 8, total: 10, unlocked: false },
              { icon: '🏆', title: 'Safety Champion', description: 'Reach level 10 in any game', progress: 6, total: 10, unlocked: false },
              { icon: '👥', title: 'Team Player', description: 'Play 5 multiplayer games', progress: 0, total: 5, unlocked: false }
            ].map((achievement, index) => (
              <Card key={index} className={`${achievement.unlocked ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`text-3xl ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{achievement.title}</h3>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                    {achievement.unlocked && <Award className="h-5 w-5 text-yellow-600" />}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{achievement.progress}/{achievement.total}</span>
                    </div>
                    <Progress value={(achievement.progress / achievement.total) * 100} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}