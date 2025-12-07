import { ReactElement } from 'react';
import { 
  People, 
  EditNote, 
  Security, 
  Speed, 
  CloudSync, 
  History 
} from '@mui/icons-material';
import type { Theme } from '@mui/material';

export interface Feature {
  iconComponent: typeof People;
  title: string;
  description: string;
  getColor: (theme: Theme) => string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export const features: Feature[] = [
  {
    iconComponent: People,
    title: 'Real-time Collaboration',
    description: 'Work together seamlessly with live cursors, presence indicators, and instant updates. See what your team is doing in real-time.',
    getColor: (theme) => theme.palette.primary.main,
  },
  {
    iconComponent: EditNote,
    title: 'Rich Text Editor',
    description: 'Powerful editing tools with formatting, images, tables, and more. Everything you need to create beautiful documents.',
    getColor: (theme) => theme.palette.success.main,
  },
  {
    iconComponent: Security,
    title: 'Secure & Private',
    description: 'Enterprise-grade security with end-to-end encryption. Your documents are safe and you control who has access.',
    getColor: (theme) => theme.palette.error.main,
  },
  {
    iconComponent: Speed,
    title: 'Lightning Fast',
    description: 'Optimized for performance. Start writing instantly with no lag, no delays, just smooth collaboration.',
    getColor: (theme) => theme.palette.warning?.main || '#F59E0B',
  },
  {
    iconComponent: CloudSync,
    title: 'Auto-save & Sync',
    description: 'Never lose your work. Every change is automatically saved and synced across all your devices instantly.',
    getColor: (theme) => theme.palette.info?.main || '#3B82F6',
  },
  {
    iconComponent: History,
    title: 'Version History',
    description: 'Track every change with complete version history. Restore previous versions with a single click.',
    getColor: (theme) => theme.palette.secondary.main,
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    role: 'Product Manager',
    company: 'TechCorp',
    content: 'CoWrite has transformed how our team collaborates. The real-time editing is seamless and the interface is intuitive.',
    avatar: 'SJ',
  },
  {
    name: 'Michael Chen',
    role: 'Content Writer',
    company: 'Creative Agency',
    content: 'Best collaborative writing tool I\'ve used. The version history feature saved us countless times.',
    avatar: 'MC',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Team Lead',
    company: 'StartupXYZ',
    content: 'Our productivity increased by 40% since switching to CoWrite. The team loves working together in real-time.',
    avatar: 'ER',
  },
];

export const stats = [
  { value: '10K+', label: 'Active Teams', color: 'primary' as const },
  { value: '1M+', label: 'Documents Created', color: 'success' as const },
  { value: '50K+', label: 'Daily Active Users', color: 'error' as const },
  { value: '99.9%', label: 'Uptime', color: 'warning' as const },
];

