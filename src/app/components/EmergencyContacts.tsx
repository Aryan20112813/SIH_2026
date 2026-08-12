import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import {
  Phone,
  Shield,
  Heart,
  Flame,
  Car,
  Users,
  AlertTriangle,
  MapPin,
  Clock,
  Waves,
  Building2,
} from 'lucide-react';

export function EmergencyContacts() {
  const [activeCategory, setActiveCategory] = useState('all');

  const emergencyServices = [
    {
      id: 'police',
      category: 'police',
      name: 'Maharashtra Police Emergency',
      number: '100',
      icon: Shield,
      description: 'Emergency police services across Maharashtra',
      available: '24/7',
      color: 'bg-blue-600',
    },
    {
      id: 'fire',
      category: 'fire',
      name: 'Maharashtra Fire Services',
      number: '101',
      icon: Flame,
      description: 'Fire department and rescue services',
      available: '24/7',
      color: 'bg-red-600',
    },
    {
      id: 'medical',
      category: 'medical',
      name: 'Ambulance Services (108)',
      number: '108',
      icon: Heart,
      description: 'Free emergency medical and ambulance services',
      available: '24/7',
      color: 'bg-green-600',
    },
    {
      id: 'traffic',
      category: 'traffic',
      name: 'Traffic Police Helpline',
      number: '103',
      icon: Car,
      description: 'Traffic emergencies and road accident assistance',
      available: '24/7',
      color: 'bg-yellow-600',
    },
    {
      id: 'women',
      category: 'helpline',
      name: 'Women Helpline Maharashtra',
      number: '181',
      icon: Users,
      description: 'Women safety, support, and rescue services',
      available: '24/7',
      color: 'bg-pink-600',
    },
    {
      id: 'child',
      category: 'helpline',
      name: 'Child Helpline (Childline)',
      number: '1098',
      icon: Users,
      description: 'Child protection and welfare services',
      available: '24/7',
      color: 'bg-purple-600',
    },
    {
      id: 'disaster',
      category: 'disaster',
      name: 'NDMA Helpline',
      number: '1078',
      icon: AlertTriangle,
      description: 'National Disaster Management Authority',
      available: '24/7',
      color: 'bg-orange-600',
    },
    {
      id: 'sdrf',
      category: 'disaster',
      name: 'Maharashtra SDRF',
      number: '1070',
      icon: Waves,
      description: 'State Disaster Response Force — floods, landslides, cyclones',
      available: '24/7',
      color: 'bg-teal-600',
    },
    {
      id: 'msdma',
      category: 'disaster',
      name: 'MSDMA Control Room',
      number: '022-22025050',
      icon: Building2,
      description: 'Maharashtra State Disaster Management Authority',
      available: '24/7',
      color: 'bg-indigo-600',
    },
  ];

  const regionalContacts = [
    {
      id: 'mumbai-police',
      city: 'Mumbai',
      name: 'Mumbai Police Control Room',
      number: '022-22621855',
      type: 'Police',
      icon: Shield,
    },
    {
      id: 'pune-police',
      city: 'Pune',
      name: 'Pune City Police Control Room',
      number: '020-26122880',
      type: 'Police',
      icon: Shield,
    },
    {
      id: 'nagpur-police',
      city: 'Nagpur',
      name: 'Nagpur City Police Control Room',
      number: '0712-2562121',
      type: 'Police',
      icon: Shield,
    },
    {
      id: 'nashik-police',
      city: 'Nashik',
      name: 'Nashik Police Control Room',
      number: '0253-2577100',
      type: 'Police',
      icon: Shield,
    },
    {
      id: 'aurangabad-police',
      city: 'Chhatrapati Sambhajinagar',
      name: 'Sambhajinagar Police Control Room',
      number: '0240-2331111',
      type: 'Police',
      icon: Shield,
    },
    {
      id: 'solapur-police',
      city: 'Solapur',
      name: 'Solapur Police Control Room',
      number: '0217-2724100',
      type: 'Police',
      icon: Shield,
    },
    {
      id: 'mumbai-fire',
      city: 'Mumbai',
      name: 'Mumbai Fire Brigade',
      number: '022-23076111',
      type: 'Fire',
      icon: Flame,
    },
    {
      id: 'pune-fire',
      city: 'Pune',
      name: 'Pune Fire Brigade',
      number: '020-25507700',
      type: 'Fire',
      icon: Flame,
    },
    {
      id: 'nagpur-fire',
      city: 'Nagpur',
      name: 'Nagpur Fire Department',
      number: '0712-2723333',
      type: 'Fire',
      icon: Flame,
    },
    {
      id: 'thane-disaster',
      city: 'Thane',
      name: 'Thane Disaster Management Cell',
      number: '022-25340088',
      type: 'Disaster',
      icon: AlertTriangle,
    },
    {
      id: 'konkan-sdrf',
      city: 'Konkan Division',
      name: 'Konkan SDRF Unit',
      number: '02352-228100',
      type: 'Disaster',
      icon: Waves,
    },
    {
      id: 'kolhapur-flood',
      city: 'Kolhapur',
      name: 'Kolhapur Flood Control Room',
      number: '0231-2650101',
      type: 'Disaster',
      icon: Waves,
    },
  ];

  const categories = [
    { id: 'all', label: 'All Services', count: emergencyServices.length },
    { id: 'police', label: 'Police', count: emergencyServices.filter(s => s.category === 'police').length },
    { id: 'fire', label: 'Fire', count: emergencyServices.filter(s => s.category === 'fire').length },
    { id: 'medical', label: 'Medical', count: emergencyServices.filter(s => s.category === 'medical').length },
    { id: 'helpline', label: 'Helplines', count: emergencyServices.filter(s => s.category === 'helpline').length },
    { id: 'disaster', label: 'Disaster', count: emergencyServices.filter(s => s.category === 'disaster').length },
    { id: 'traffic', label: 'Traffic', count: emergencyServices.filter(s => s.category === 'traffic').length },
  ];

  const filteredServices = activeCategory === 'all'
    ? emergencyServices
    : emergencyServices.filter(service => service.category === activeCategory);

  const makeCall = (number: string) => {
    window.open(`tel:${number}`, '_self');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <Phone className="h-6 w-6 text-red-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Emergency Contacts</h1>
          </div>
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="h-5 w-5 text-blue-600" />
            <span className="text-lg font-medium text-blue-600">Maharashtra Region</span>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Quick access to emergency services and helplines across Maharashtra state.
            All numbers are operational 24/7 for immediate assistance during emergencies.
          </p>
        </motion.div>
      </div>

      {/* Quick Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <Button onClick={() => makeCall('100')} className="h-20 bg-blue-600 hover:bg-blue-700 flex flex-col gap-2">
          <Shield className="h-6 w-6" />
          <span>Police 100</span>
        </Button>
        <Button onClick={() => makeCall('101')} className="h-20 bg-red-600 hover:bg-red-700 flex flex-col gap-2">
          <Flame className="h-6 w-6" />
          <span>Fire 101</span>
        </Button>
        <Button onClick={() => makeCall('108')} className="h-20 bg-green-600 hover:bg-green-700 flex flex-col gap-2">
          <Heart className="h-6 w-6" />
          <span>Medical 108</span>
        </Button>
        <Button onClick={() => makeCall('1070')} className="h-20 bg-orange-600 hover:bg-orange-700 flex flex-col gap-2">
          <Waves className="h-6 w-6" />
          <span>SDRF 1070</span>
        </Button>
      </motion.div>

      {/* Category Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-wrap justify-center gap-2"
      >
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={activeCategory === category.id ? 'default' : 'outline'}
            onClick={() => setActiveCategory(category.id)}
            className={activeCategory === category.id ? 'bg-blue-600 text-white' : 'hover:bg-blue-50'}
          >
            {category.label}
            <Badge variant="secondary" className="ml-2">{category.count}</Badge>
          </Button>
        ))}
      </motion.div>

      {/* Emergency Services Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredServices.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-600">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 ${service.color} rounded-full flex items-center justify-center`}>
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="h-4 w-4 text-green-600" />
                      <span className="text-sm text-green-600 font-medium">{service.available}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 text-sm">{service.description}</p>
                <Button
                  onClick={() => makeCall(service.number)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-xl font-bold py-3"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  {service.number}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Regional Contacts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          District & City Emergency Contacts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {regionalContacts.map((contact, index) => (
            <motion.div
              key={contact.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <contact.icon className="h-5 w-5 text-blue-600" />
                    <div>
                      <h3 className="font-medium text-gray-900">{contact.name}</h3>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3 w-3 text-gray-500" />
                        <span className="text-sm text-gray-500">{contact.city}</span>
                        <Badge variant="outline" className="text-xs">{contact.type}</Badge>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => makeCall(contact.number)}
                    variant="outline"
                    className="w-full"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    {contact.number}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Important Note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="bg-red-50 border border-red-200 rounded-lg p-6"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-6 w-6 text-red-600 mt-1 shrink-0" />
          <div>
            <h3 className="font-bold text-red-900 mb-2">Important Emergency Guidelines</h3>
            <ul className="text-red-700 space-y-1 text-sm">
              <li>• Stay calm and provide clear information about your exact location</li>
              <li>• During floods (Konkan/Kolhapur/Sangli), call SDRF on 1070 immediately</li>
              <li>• For Mumbai-specific emergencies, Brihanmumbai Municipal Corporation helpline: 1916</li>
              <li>• Keep your district Tehsildar and Collector office number saved</li>
              <li>• In case of natural disasters, follow MSDMA and NDMA advisories</li>
              <li>• Download the Sachet App (NDMA) for real-time disaster alerts across Maharashtra</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
