import { useState } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { User, Settings, LogOut, Shield, GraduationCap, BookOpen, Award } from 'lucide-react';
import { useAuth } from './AuthContext';

export function UserProfile() {
  const { user, logout } = useAuth();

  if (!user) return null;

  const getRoleIcon = () => {
    switch (user.role) {
      case 'student': return <User className="h-4 w-4" />;
      case 'school_admin': return <GraduationCap className="h-4 w-4" />;
      case 'system_admin': return <Shield className="h-4 w-4" />;
    }
  };

  const getRoleLabel = () => {
    switch (user.role) {
      case 'student': return 'Student';
      case 'school_admin': return 'School Admin';
      case 'system_admin': return 'System Admin';
    }
  };

  const getRoleBadgeColor = () => {
    switch (user.role) {
      case 'student': return 'bg-blue-100 text-blue-800';
      case 'school_admin': return 'bg-green-100 text-green-800';
      case 'system_admin': return 'bg-purple-100 text-purple-800';
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="bg-orange-500 text-white">
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent className="w-80" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="bg-orange-500 text-white text-lg">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium leading-none">{user.name}</p>
                <p className="text-xs leading-none text-muted-foreground mt-1">
                  {user.email}
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <Badge className={getRoleBadgeColor()}>
                {getRoleIcon()}
                <span className="ml-1">{getRoleLabel()}</span>
              </Badge>
              {user.verified && (
                <Badge variant="outline" className="text-green-600 border-green-600">
                  ✓ Verified
                </Badge>
              )}
            </div>
            
            {user.institution && (
              <div className="text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <BookOpen className="h-3 w-3" />
                  <span>{user.institution}</span>
                </div>
                {user.location && (
                  <div className="flex items-center gap-1 mt-1">
                    <span>📍 {user.location}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </DropdownMenuLabel>
        
        <DropdownMenuSeparator />
        
        {user.role === 'student' && (
          <>
            <DropdownMenuItem>
              <BookOpen className="mr-2 h-4 w-4" />
              <span>My Progress</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Award className="mr-2 h-4 w-4" />
              <span>Certificates</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        
        {user.role === 'school_admin' && (
          <>
            <DropdownMenuItem>
              <GraduationCap className="mr-2 h-4 w-4" />
              <span>Manage Students</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <BookOpen className="mr-2 h-4 w-4" />
              <span>School Dashboard</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        
        {user.role === 'system_admin' && (
          <>
            <DropdownMenuItem>
              <Shield className="mr-2 h-4 w-4" />
              <span>System Overview</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <BookOpen className="mr-2 h-4 w-4" />
              <span>Manage Institutions</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        
        <DropdownMenuItem>
          <User className="mr-2 h-4 w-4" />
          <span>Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings className="mr-2 h-4 w-4" />
          <span>Settings</span>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuItem 
          onClick={logout}
          className="text-red-600 focus:text-red-600 focus:bg-red-50 font-medium"
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}