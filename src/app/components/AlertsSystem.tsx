import { useState } from 'react';
import { AlertTriangle, Phone, MessageSquare, Mail, MapPin, Clock, Users, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { motion, AnimatePresence } from 'motion/react';

interface EmergencyAlert {
  id: string;
  type: 'earthquake' | 'fire' | 'flood' | 'cyclone' | 'general';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  title: string;
  description: string;
  location: string;
  timestamp: Date;
  source: 'NDMA' | 'Local Authority' | 'System';
  isActive: boolean;
  affectedAreas: string[];
  instructions: string[];
}

interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  isVerified: boolean;
  lastContact?: Date;
}

const mockAlerts: EmergencyAlert[] = [
  {
    id: '1',
    type: 'earthquake',
    severity: 'High',
    title: 'Earthquake Alert - Delhi NCR',
    description: 'Magnitude 5.8 earthquake detected 45km from Delhi. Aftershocks possible.',
    location: 'Delhi NCR, Gurgaon, Noida',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    source: 'NDMA',
    isActive: true,
    affectedAreas: ['Delhi', 'Gurgaon', 'Noida', 'Faridabad'],
    instructions: [
      'Move to safe locations away from windows',
      'Do not use elevators',
      'Be prepared for aftershocks',
      'Check on neighbors and family'
    ]
  },
  {
    id: '2',
    type: 'flood',
    severity: 'Medium',
    title: 'Heavy Rainfall Warning',
    description: 'IMD issues heavy rainfall warning for next 24 hours. Waterlogging expected.',
    location: 'Mumbai, Thane, Pune',
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    source: 'Local Authority',
    isActive: true,
    affectedAreas: ['Mumbai', 'Thane', 'Pune', 'Navi Mumbai'],
    instructions: [
      'Avoid unnecessary travel',
      'Stay away from waterlogged areas',
      'Keep emergency kit ready',
      'Monitor weather updates'
    ]
  },
  {
    id: '3',
    type: 'fire',
    severity: 'Critical',
    title: 'Fire Incident - Commercial Complex',
    description: 'Major fire reported at Sector 18 market. Evacuation in progress.',
    location: 'Sector 18, Noida',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    source: 'Local Authority',
    isActive: false,
    affectedAreas: ['Sector 18', 'Sector 19', 'Sector 20'],
    instructions: [
      'Avoid the area completely',
      'Follow traffic diversions',
      'Emergency services active'
    ]
  }
];

const emergencyContacts: EmergencyContact[] = [
  { id: '1', name: 'Papa (Rajesh Kumar)', relationship: 'Father', phone: '+91 98765 43210', isVerified: true, lastContact: new Date(Date.now() - 30 * 60 * 1000) },
  { id: '2', name: 'Mama (Sunita Devi)', relationship: 'Mother', phone: '+91 98765 43211', isVerified: true, lastContact: new Date(Date.now() - 45 * 60 * 1000) },
  { id: '3', name: 'Didi (Priya Sharma)', relationship: 'Sister', phone: '+91 98765 43212', isVerified: true },
  { id: '4', name: 'School Office', relationship: 'Institution', phone: '+91 11 2654 3210', isVerified: true },
  { id: '5', name: 'Local Police Station', relationship: 'Emergency Service', phone: '100', isVerified: true }
];

export function AlertsSystem() {
  const [alerts, setAlerts] = useState<EmergencyAlert[]>(mockAlerts);
  const [safetyStatus, setSafetyStatus] = useState<'safe' | 'help_needed' | 'unknown'>('unknown');
  const [lastCheckIn, setLastCheckIn] = useState<Date | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'earthquake': return '🌍';
      case 'fire': return '🔥';
      case 'flood': return '🌊';
      case 'cyclone': return '🌪️';
      default: return '⚠️';
    }
  };

  const sendSafetyCheckIn = (status: 'safe' | 'help_needed') => {
    setSafetyStatus(status);
    setLastCheckIn(new Date());
    console.log(`Safety check-in sent: ${status} to ${emergencyContacts.length} contacts`);
  };

  const activeAlerts = alerts.filter(alert => alert.isActive);
  const recentAlerts = alerts.filter(alert => !alert.isActive);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Real-Time Alerts & Communication</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Stay informed with GIS-based alerts from NDMA and local authorities. 
          Quickly communicate your safety status to family and emergency services.
        </p>
      </div>

      {/* Safety Check-in Panel */}
      <Card className="border-2 border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <CheckCircle className="h-6 w-6" />
            Safety Check-in
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Current Status</h3>
              <p className="text-sm text-muted-foreground">
                Let your contacts know you're safe or need help
              </p>
              {lastCheckIn && (
                <p className="text-xs text-blue-600 mt-1">
                  Last check-in: {lastCheckIn.toLocaleString()}
                </p>
              )}
            </div>
            <Badge 
              className={
                safetyStatus === 'safe' 
                  ? 'bg-green-100 text-green-800' 
                  : safetyStatus === 'help_needed'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-gray-100 text-gray-800'
              }
            >
              {safetyStatus === 'safe' ? '✅ Safe' : safetyStatus === 'help_needed' ? '🆘 Need Help' : '❓ Unknown'}
            </Badge>
          </div>
          
          <div className="flex gap-3">
            <Button 
              onClick={() => sendSafetyCheckIn('safe')}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              I'm Safe
            </Button>
            <Button 
              onClick={() => sendSafetyCheckIn('help_needed')}
              variant="destructive"
              className="flex-1"
            >
              <XCircle className="h-4 w-4 mr-2" />
              Need Help
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-red-600 flex items-center gap-2">
            <AlertTriangle className="h-6 w-6" />
            Active Emergency Alerts ({activeAlerts.length})
          </h3>
          
          <AnimatePresence>
            {activeAlerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <Alert className={`${getSeverityColor(alert.severity)} border-l-4`}>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{getTypeIcon(alert.type)}</span>
                          <h4 className="font-semibold">{alert.title}</h4>
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity}
                          </Badge>
                        </div>
                        
                        <p className="mb-2">{alert.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3 text-sm">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>{alert.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{alert.timestamp.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>Source: {alert.source}</span>
                          </div>
                        </div>

                        <div className="mb-3">
                          <h5 className="font-medium mb-1">Affected Areas:</h5>
                          <div className="flex flex-wrap gap-1">
                            {alert.affectedAreas.map((area) => (
                              <Badge key={area} variant="outline" className="text-xs">
                                {area}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="font-medium mb-2">Safety Instructions:</h5>
                          <ul className="text-sm space-y-1">
                            {alert.instructions.map((instruction, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <span className="text-blue-600 mt-1">•</span>
                                <span>{instruction}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </AlertDescription>
                </Alert>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Emergency Contacts */}
      

      {/* Communication Channels */}
      

      {/* Recent Alerts History */}
      {recentAlerts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Alerts History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentAlerts.slice(0, 3).map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg opacity-75">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{getTypeIcon(alert.type)}</span>
                    <div>
                      <h4 className="font-medium">{alert.title}</h4>
                      <p className="text-sm text-muted-foreground">{alert.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-1">Resolved</Badge>
                    <p className="text-xs text-muted-foreground">
                      {alert.timestamp.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}