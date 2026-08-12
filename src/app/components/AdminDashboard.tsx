import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, BookOpen, Award, AlertTriangle, Download, Filter, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';

const preparednessData = [
  { month: 'Jan', score: 65, participation: 78 },
  { month: 'Feb', score: 72, participation: 82 },
  { month: 'Mar', score: 68, participation: 85 },
  { month: 'Apr', score: 75, participation: 88 },
  { month: 'May', score: 82, participation: 91 },
  { month: 'Jun', score: 78, participation: 89 }
];

const moduleCompletionData = [
  { module: 'Earthquake', completed: 1245, total: 1500, percentage: 83 },
  { module: 'Fire Safety', completed: 1389, total: 1500, percentage: 93 },
  { module: 'Flood Prep', completed: 892, total: 1500, percentage: 59 },
  { module: 'Cyclone', completed: 567, total: 1500, percentage: 38 }
];

const regionRiskData = [
  { region: 'Delhi NCR', earthquake: 85, fire: 45, flood: 30, cyclone: 10 },
  { region: 'Mumbai', earthquake: 25, fire: 70, flood: 80, cyclone: 40 },
  { region: 'Chennai', earthquake: 20, fire: 55, flood: 60, cyclone: 90 },
  { region: 'Kolkata', earthquake: 40, fire: 50, flood: 85, cyclone: 70 },
  { region: 'Bangalore', earthquake: 15, fire: 60, flood: 35, cyclone: 15 }
];

const drillParticipationData = [
  { name: 'Earthquake', value: 1245, color: '#ff6b35' },
  { name: 'Fire', value: 1389, color: '#f7931e' },
  { name: 'Flood', value: 892, color: '#4169e1' },
  { name: 'Cyclone', value: 567, color: '#9370db' }
];

const institutionPerformance = [
  { name: 'Delhi Public School', students: 850, avgScore: 92, drillsCompleted: 45, certificates: 782 },
  { name: 'Kendriya Vidyalaya', students: 720, avgScore: 88, drillsCompleted: 42, certificates: 634 },
  { name: 'DAV Public School', students: 680, avgScore: 85, drillsCompleted: 38, certificates: 578 },
  { name: 'Modern School', students: 590, avgScore: 90, drillsCompleted: 41, certificates: 531 },
  { name: 'St. Josephs School', students: 520, avgScore: 87, drillsCompleted: 39, certificates: 452 }
];

export function AdminDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const totalStudents = 15420;
  const totalInstitutions = 156;
  const totalCertificates = 8934;
  const avgPreparednessScore = 78;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Admin Dashboard</h2>
          <p className="text-gray-600">
            Monitor preparedness scores, track participation, and analyze regional risk trends
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-40">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="north">North India</SelectItem>
              <SelectItem value="south">South India</SelectItem>
              <SelectItem value="east">East India</SelectItem>
              <SelectItem value="west">West India</SelectItem>
            </SelectContent>
          </Select>

          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{totalStudents.toLocaleString()}</p>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12% from last month
                </p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Institutions</p>
                <p className="text-2xl font-bold">{totalInstitutions}</p>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +8 new this month
                </p>
              </div>
              <BookOpen className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Certificates Issued</p>
                <p className="text-2xl font-bold">{totalCertificates.toLocaleString()}</p>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +345 this week
                </p>
              </div>
              <Award className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Preparedness</p>
                <p className="text-2xl font-bold">{avgPreparednessScore}%</p>
                <p className="text-xs text-yellow-600 flex items-center mt-1">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  +5% improvement
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="participation">Participation</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="regional">Regional Risk</TabsTrigger>
          <TabsTrigger value="institutions">Institutions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Preparedness Score Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={preparednessData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="#ff6b35" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Drill Participation Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={drillParticipationData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {drillParticipationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Module Completion Rates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {moduleCompletionData.map((module) => (
                  <div key={module.module} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{module.module}</span>
                      <span className="text-sm text-muted-foreground">
                        {module.completed}/{module.total} ({module.percentage}%)
                      </span>
                    </div>
                    <Progress value={module.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="participation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Participation Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={preparednessData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="participation" stroke="#4169e1" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6 text-center">
                <h3 className="text-2xl font-bold text-green-600">89%</h3>
                <p className="text-sm text-muted-foreground">Active Students</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <h3 className="text-2xl font-bold text-blue-600">92%</h3>
                <p className="text-sm text-muted-foreground">Drill Attendance</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <h3 className="text-2xl font-bold text-purple-600">76%</h3>
                <p className="text-sm text-muted-foreground">Module Completion</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <h3 className="text-2xl font-bold text-orange-600">58%</h3>
                <p className="text-sm text-muted-foreground">Certified Students</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={preparednessData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="score" fill="#ff6b35" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Top Performers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Priya Sharma - 98%', 'Arjun Patel - 95%', 'Sneha Reddy - 93%'].map((performer, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Badge variant="outline">{index + 1}</Badge>
                      <span className="text-sm">{performer}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-center">Needs Attention</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Module completion <60%', 'Drill attendance <70%', 'No recent activity'].map((issue, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm">{issue}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-center">Resource Gaps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['VR equipment needed', 'Language content missing', 'Staff training required'].map((gap, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <span className="text-sm">{gap}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="regional" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Regional Risk Assessment</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {regionRiskData.map((region) => (
                  <div key={region.region} className="space-y-3">
                    <h4 className="font-semibold">{region.region}</h4>
                    <div className="grid grid-cols-4 gap-4">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">Earthquake</span>
                          <span className="text-sm">{region.earthquake}%</span>
                        </div>
                        <Progress value={region.earthquake} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">Fire</span>
                          <span className="text-sm">{region.fire}%</span>
                        </div>
                        <Progress value={region.fire} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">Flood</span>
                          <span className="text-sm">{region.flood}%</span>
                        </div>
                        <Progress value={region.flood} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">Cyclone</span>
                          <span className="text-sm">{region.cyclone}%</span>
                        </div>
                        <Progress value={region.cyclone} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="institutions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Institution Performance Rankings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {institutionPerformance.map((institution, index) => (
                  <div key={institution.name} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline">#{index + 1}</Badge>
                        <h4 className="font-semibold">{institution.name}</h4>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        Score: {institution.avgScore}%
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">{institution.students}</span> students enrolled
                      </div>
                      <div>
                        <span className="font-medium">{institution.drillsCompleted}</span> drills completed
                      </div>
                      <div>
                        <span className="font-medium">{institution.certificates}</span> certificates issued
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}