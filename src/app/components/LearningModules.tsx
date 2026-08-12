import { useState } from 'react';
import { Book, Play, Star, Award, MapPin, Languages, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  progress: number;
  rating: number;
  enrolledCount: number;
  image: string;
  regionSpecific: string[];
  languages: string[];
  topics: string[];
}

const modules: Module[] = [
  {
    id: '1',
    title: 'Earthquake Safety & Response',
    description: 'Comprehensive guide to earthquake preparedness, response, and recovery techniques specific to seismic zones.',
    duration: '45 mins',
    difficulty: 'Beginner',
    progress: 75,
    rating: 4.8,
    enrolledCount: 12450,
    image: 'https://images.unsplash.com/photo-1746971518343-21068cb23a57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aHF1YWtlJTIwZHJpbGwlMjBzaW11bGF0aW9ufGVufDF8fHx8MTc1Nzc2MDI3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    regionSpecific: ['Delhi NCR', 'Himachal Pradesh', 'Uttarakhand', 'Assam'],
    languages: ['Hindi', 'English', 'Assamese'],
    topics: ['Drop, Cover, Hold', 'Building Safety', 'Emergency Kit', 'Aftershocks']
  },
  {
    id: '2',
    title: 'Fire Safety & Prevention',
    description: 'Learn fire prevention, evacuation procedures, and firefighting basics for homes and schools.',
    duration: '30 mins',
    difficulty: 'Beginner',
    progress: 60,
    rating: 4.9,
    enrolledCount: 8930,
    image: 'https://images.unsplash.com/photo-1627257062083-0b09fafdeed5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXJlJTIwc2FmZXR5JTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc1NzY5ODI1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    regionSpecific: ['Mumbai', 'Bangalore', 'Chennai', 'Pune'],
    languages: ['Hindi', 'English', 'Marathi', 'Tamil', 'Kannada'],
    topics: ['Fire Triangle', 'Evacuation Routes', 'Fire Extinguishers', 'Smoke Safety']
  },
  {
    id: '3',
    title: 'Flood Preparedness & Response',
    description: 'Master flood prediction, preparation, and response strategies for monsoon-prone regions.',
    duration: '50 mins',
    difficulty: 'Intermediate',
    progress: 25,
    rating: 4.7,
    enrolledCount: 15670,
    image: 'https://images.unsplash.com/photo-1705829512777-a1c874e41763?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9vZCUyMGRpc2FzdGVyJTIwcHJlcGFyZWRuZXNzfGVufDF8fHx8MTc1Nzc2MDI3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    regionSpecific: ['Kerala', 'West Bengal', 'Odisha', 'Bihar'],
    languages: ['Hindi', 'English', 'Bengali', 'Malayalam', 'Odia'],
    topics: ['Early Warning', 'Evacuation', 'Water Safety', 'Relief Operations']
  },
  {
    id: '4',
    title: 'Cyclone Safety Measures',
    description: 'Comprehensive cyclone preparedness for coastal regions with real-time tracking and safety protocols.',
    duration: '40 mins',
    difficulty: 'Intermediate',
    progress: 0,
    rating: 4.6,
    enrolledCount: 7820,
    image: 'https://images.unsplash.com/photo-1606495813362-8efff01b8573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWVyZ2VuY3klMjBhbGVydCUyMG1vYmlsZSUyMGFwcHxlbnwxfHx8fDE3NTc3NjAyODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    regionSpecific: ['Tamil Nadu', 'Andhra Pradesh', 'Odisha', 'Gujarat'],
    languages: ['Hindi', 'English', 'Tamil', 'Telugu', 'Gujarati'],
    topics: ['Storm Tracking', 'Shelter Preparation', 'Wind Safety', 'Storm Surge']
  }
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'Beginner': return 'bg-green-100 text-green-800';
    case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
    case 'Advanced': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

function ModuleCard({ module, onSelect }: { module: Module; onSelect: (m: Module) => void }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="cursor-pointer"
    >
      <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow">
        <div className="relative">
          <ImageWithFallback
            src={module.image}
            alt={module.title}
            className="w-full h-48 object-cover"
          />
          <Badge className={`absolute top-2 right-2 ${getDifficultyColor(module.difficulty)}`}>
            {module.difficulty}
          </Badge>
          {module.progress > 0 && (
            <div className="absolute bottom-2 left-2 right-2">
              <Progress value={module.progress} className="h-2" />
              <span className="text-xs text-white drop-shadow-md">{module.progress}% Complete</span>
            </div>
          )}
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-semibold mb-2">{module.title}</h3>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{module.description}</p>
          
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {module.duration}
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 text-yellow-500" />
              {module.rating}
            </div>
            <div className="flex items-center gap-1">
              <Book className="h-3 w-3" />
              {module.enrolledCount.toLocaleString()}
            </div>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <MapPin className="h-3 w-3 text-blue-500" />
            <span className="text-xs">{module.regionSpecific.slice(0, 2).join(', ')} +{module.regionSpecific.length - 2} more</span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <Languages className="h-3 w-3 text-green-500" />
            <span className="text-xs">{module.languages.join(', ')}</span>
          </div>

          <div className="flex flex-wrap gap-1 mb-4">
            {module.topics.slice(0, 3).map((topic) => (
              <Badge key={topic} variant="outline" className="text-xs">
                {topic}
              </Badge>
            ))}
          </div>

          <Button 
            className="w-full" 
            onClick={() => onSelect(module)}
            variant={module.progress > 0 ? "default" : "outline"}
          >
            <Play className="h-4 w-4 mr-2" />
            {module.progress > 0 ? 'Continue Learning' : 'Start Module'}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function LearningModules() {
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Interactive Learning Modules</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Master disaster preparedness with region-specific content in your preferred language. 
          Learn from real scenarios and expert guidance.
        </p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All Modules</TabsTrigger>
          <TabsTrigger value="beginner">Beginner</TabsTrigger>
          <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
          <TabsTrigger value="regional">Regional Focus</TabsTrigger>
          <TabsTrigger value="progress">My Progress</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {modules.map((module) => (
              <ModuleCard key={module.id} module={module} onSelect={setSelectedModule} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="beginner">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {modules.filter(m => m.difficulty === 'Beginner').map((module) => (
              <ModuleCard key={module.id} module={module} onSelect={setSelectedModule} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="intermediate">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {modules.filter(m => m.difficulty === 'Intermediate').map((module) => (
              <ModuleCard key={module.id} module={module} onSelect={setSelectedModule} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="regional">
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-4">Content Tailored to Your Region</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {modules.map((module) => (
                <ModuleCard key={module.id} module={module} onSelect={setSelectedModule} />
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="progress">
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-2">Your Learning Journey</h3>
              <div className="flex items-center justify-center gap-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">3</div>
                  <div className="text-sm text-muted-foreground">Modules Started</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">1</div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">45%</div>
                  <div className="text-sm text-muted-foreground">Average Progress</div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.filter(m => m.progress > 0).map((module) => (
                <ModuleCard key={module.id} module={module} onSelect={setSelectedModule} />
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}