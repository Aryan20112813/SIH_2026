import { useState } from 'react';
import { Award, Shield, Download, Share2, QrCode, CheckCircle, ExternalLink, Copy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { motion } from 'motion/react';

interface Certificate {
  id: string;
  title: string;
  type: 'module' | 'drill' | 'comprehensive';
  issuedDate: Date;
  expiryDate?: Date;
  blockchainHash: string;
  verificationLink: string;
  skills: string[];
  issuer: string;
  score?: number;
  level: 'Basic' | 'Intermediate' | 'Advanced' | 'Expert';
}

const userCertificates: Certificate[] = [
  {
    id: 'cert_001',
    title: 'Earthquake Safety Specialist',
    type: 'module',
    issuedDate: new Date('2024-05-15'),
    expiryDate: new Date('2026-05-15'),
    blockchainHash: '0x7d4a9f2e8c1b3a5f6e9d8c7b4a2e1f9c8d7b6a5e4f3c2b1a',
    verificationLink: 'https://verify.sahaayak.edu/cert_001',
    skills: ['Drop, Cover, Hold', 'Aftershock Response', 'Emergency Kit Preparation', 'Building Assessment'],
    issuer: 'National Disaster Management Authority',
    score: 92,
    level: 'Advanced'
  },
  {
    id: 'cert_002',
    title: 'Fire Safety Expert',
    type: 'comprehensive',
    issuedDate: new Date('2024-06-20'),
    expiryDate: new Date('2027-06-20'),
    blockchainHash: '0x3c8e7f2a9b1d5c4e8f7a6b5c9d2e8f1a7b6c5d4e9f8a7b6c',
    verificationLink: 'https://verify.sahaayak.edu/cert_002',
    skills: ['Fire Prevention', 'Evacuation Leadership', 'Fire Extinguisher Use', 'Smoke Safety'],
    issuer: 'Fire Safety Council of India',
    score: 96,
    level: 'Expert'
  },
  {
    id: 'cert_003',
    title: 'Emergency Drill Coordinator',
    type: 'drill',
    issuedDate: new Date('2024-07-10'),
    blockchainHash: '0x5f9e8d7c6b5a4e3f2c1b9a8d7c6b5a4e3f2c1b9a8d7c6b5a',
    verificationLink: 'https://verify.sahaayak.edu/cert_003',
    skills: ['Drill Planning', 'Team Coordination', 'Safety Assessment', 'Crisis Communication'],
    issuer: 'Sahaayak Education Platform',
    score: 89,
    level: 'Intermediate'
  }
];

const upcomingCertifications = [
  { title: 'Flood Response Management', progress: 78, requiredScore: 85, estimatedDate: '2024-08-15' },
  { title: 'Cyclone Preparedness', progress: 45, requiredScore: 80, estimatedDate: '2024-09-20' },
  { title: 'Advanced Emergency Leadership', progress: 23, requiredScore: 90, estimatedDate: '2024-11-10' }
];

export function BlockchainCertifications() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [copied, setCopied] = useState(false);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Basic': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-blue-100 text-blue-800';
      case 'Advanced': return 'bg-purple-100 text-purple-800';
      case 'Expert': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'module': return '📚';
      case 'drill': return '🎯';
      case 'comprehensive': return '🏆';
      default: return '📜';
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadCertificate = (cert: Certificate) => {
    // Simulate certificate download
    console.log(`Downloading certificate: ${cert.title}`);
    // In a real implementation, this would generate and download a PDF
  };

  const shareCertificate = (cert: Certificate) => {
    // Simulate sharing
    if (navigator.share) {
      navigator.share({
        title: cert.title,
        text: `I've earned a ${cert.title} certification from ${cert.issuer}!`,
        url: cert.verificationLink
      });
    } else {
      copyToClipboard(cert.verificationLink);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Digital Certifications</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Earn verifiable digital certificates with tamper-proof blockchain technology. 
          Build your safety credentials for academic portfolios and job applications.
        </p>
      </div>

      {/* Blockchain Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-6 text-center">
            <Shield className="h-10 w-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Tamper-Proof</h3>
            <p className="text-sm text-blue-700">
              Certificates secured on blockchain technology, impossible to forge or alter
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6 text-center">
            <CheckCircle className="h-10 w-10 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Instantly Verifiable</h3>
            <p className="text-sm text-green-700">
              Employers and institutions can verify credentials in seconds
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="pt-6 text-center">
            <Award className="h-10 w-10 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Lifetime Access</h3>
            <p className="text-sm text-purple-700">
              Your certificates are permanently stored and accessible forever
            </p>
          </CardContent>
        </Card>
      </div>

      {/* User's Certificates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-6 w-6 text-yellow-600" />
            My Certificates ({userCertificates.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {userCertificates.map((cert) => (
              <motion.div
                key={cert.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedCert(cert)}
                className="cursor-pointer"
              >
                <Card className="h-full hover:shadow-lg transition-shadow border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-3xl">{getTypeIcon(cert.type)}</span>
                      <Badge className={getLevelColor(cert.level)}>
                        {cert.level}
                      </Badge>
                    </div>
                    
                    <h3 className="font-bold text-lg mb-2 text-gray-800">{cert.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{cert.issuer}</p>
                    
                    {cert.score && (
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm font-medium">Score:</span>
                        <Badge className="bg-green-100 text-green-800">
                          {cert.score}%
                        </Badge>
                      </div>
                    )}
                    
                    <div className="text-xs text-gray-500 mb-4">
                      <div>Issued: {cert.issuedDate.toLocaleDateString()}</div>
                      {cert.expiryDate && (
                        <div>Expires: {cert.expiryDate.toLocaleDateString()}</div>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {cert.skills.slice(0, 2).map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {cert.skills.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{cert.skills.length - 2} more
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          downloadCertificate(cert);
                        }}
                        className="flex-1"
                      >
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          shareCertificate(cert);
                        }}
                        className="flex-1"
                      >
                        <Share2 className="h-3 w-3 mr-1" />
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Certificate Detail Modal */}
      {selectedCert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedCert(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold">{selectedCert.title}</h3>
                <Button variant="ghost" onClick={() => setSelectedCert(null)}>
                  ✕
                </Button>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="text-6xl">{getTypeIcon(selectedCert.type)}</span>
                  <div>
                    <Badge className={getLevelColor(selectedCert.level)}>
                      {selectedCert.level} Level
                    </Badge>
                    <h4 className="text-lg font-semibold mt-1">{selectedCert.issuer}</h4>
                    <p className="text-sm text-muted-foreground">
                      Issued on {selectedCert.issuedDate.toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <Separator />

                <div>
                  <h5 className="font-semibold mb-2">Skills Certified</h5>
                  <div className="flex flex-wrap gap-2">
                    {selectedCert.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h5 className="font-semibold mb-3">Blockchain Verification</h5>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-600">Blockchain Hash:</label>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="text-xs bg-white p-2 rounded border flex-1 font-mono">
                          {selectedCert.blockchainHash}
                        </code>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(selectedCert.blockchainHash)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-600">Verification Link:</label>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="text-xs bg-white p-2 rounded border flex-1">
                          {selectedCert.verificationLink}
                        </code>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(selectedCert.verificationLink, '_blank')}
                        >
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button 
                    onClick={() => downloadCertificate(selectedCert)}
                    className="flex-1"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Certificate
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => shareCertificate(selectedCert)}
                    className="flex-1"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Credential
                  </Button>
                  <Button variant="outline" size="icon">
                    <QrCode className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Progress Towards New Certificates */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Certifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {upcomingCertifications.map((cert, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">{cert.title}</h4>
                  <div className="text-sm text-muted-foreground">
                    Est. {new Date(cert.estimatedDate).toLocaleDateString()}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress: {cert.progress}% (Required: {cert.requiredScore}%)</span>
                    <span className="text-muted-foreground">
                      {cert.requiredScore - cert.progress}% remaining
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(cert.progress / cert.requiredScore) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Integration with Portfolios */}
      <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <CardContent className="p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Integrate with Your Professional Profile</h3>
            <p className="mb-6 opacity-90">
              Add your safety certifications to LinkedIn, academic portfolios, and job applications. 
              Employers value safety training and emergency preparedness skills.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button variant="secondary" size="lg">
                <ExternalLink className="h-4 w-4 mr-2" />
                Add to LinkedIn
              </Button>
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-indigo-600">
                <Download className="h-4 w-4 mr-2" />
                Export Portfolio
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Copy Success Toast */}
      {copied && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg z-50"
        >
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Copied to clipboard!
          </div>
        </motion.div>
      )}
    </div>
  );
}