'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Box, 
  Typography, 
  List, 
  Paper, 
  IconButton, 
  Tooltip,
  useTheme,
  alpha,
  Drawer,
  useMediaQuery,
} from '@mui/material';
import { 
  Menu, 
  Add, 
  Description, 
  Star,
  Archive,
  Close,
} from '@mui/icons-material';
import { useSidebar } from './SidebarContext';
import Button from '../ui/Button';
import SidebarDocumentItem from '../docs/SidebarDocumentItem';
import { Document } from '@/types/docs.types';

interface SidebarProps {
  documents?: Document[];
}

export default function Sidebar({ documents = [] }: SidebarProps) {
  const theme = useTheme();
  const pathname = usePathname();
  const { isCollapsed, isMobileOpen, toggleSidebar, toggleMobileSidebar, closeMobileSidebar } = useSidebar();
  
  // Responsive breakpoints
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.between('md', 'lg'));
  
  const mockDocuments = documents.length > 0 ? documents : [
    { id: '1', title: 'Getting Started', updatedAt: '2 hours ago' },
    { id: '2', title: 'Project Notes', updatedAt: '1 day ago' },
    { id: '3', title: 'Meeting Minutes', updatedAt: '3 days ago' },
  ];

  // Responsive sidebar width
  const sidebarWidth = isCollapsed && !isMobile ? 72 : 280;
  
  // Hide document list when collapsed to save space (desktop only)
  const showDocumentList = (!isCollapsed || isMobile) && mockDocuments.length > 0;
  
  const navigationItems = [
    { icon: <Description />, label: 'All Documents', href: '/docs', count: null },
    { icon: <Star />, label: 'Starred', href: '/docs?filter=starred', count: null },
    { icon: <Archive />, label: 'Archived', href: '/docs?filter=archived', count: null },
  ];

  // Sidebar content component (reusable for drawer and permanent)
  const SidebarContent = ({ onItemClick }: { onItemClick?: () => void }) => (
    <Paper
      elevation={0}
      sx={{
        width: '100%',
        height: '100%',
        minHeight: '100%',
        borderRight: isMobile ? 'none' : `1px solid ${theme.palette.divider}`,
        backgroundColor: theme.palette.mode === 'light' ? '#F9FAFB' : '#1F2937',
        borderRadius: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header with Menu Toggle and New Document Button */}
      <Box
        sx={{
          p: isCollapsed && !isMobile ? 1.5 : 2,
          borderBottom: `1px solid ${theme.palette.divider}`,
          display: 'flex',
          flexDirection: isCollapsed && !isMobile ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: isCollapsed && !isMobile ? 'center' : 'space-between',
          gap: isCollapsed && !isMobile ? 1.5 : 1,
          minHeight: isCollapsed && !isMobile ? 'auto' : 56,
        }}
      >
        {isMobile && (
          <IconButton
            onClick={closeMobileSidebar}
            size="small"
            sx={{
              color: theme.palette.text.secondary,
            }}
          >
            <Close />
          </IconButton>
        )}
        
        {!isMobile && (
          <Tooltip title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} placement="right">
            <IconButton
              onClick={toggleSidebar}
              size="small"
              sx={{
                color: theme.palette.text.secondary,
                '&:hover': {
                  backgroundColor: alpha(theme.palette.action.hover, 0.1),
                },
              }}
            >
              <Menu />
            </IconButton>
          </Tooltip>
        )}

        {/* New Document Button */}
        {isCollapsed && !isMobile ? (
          <Tooltip title="New Document" placement="right">
            <IconButton
              component={Link}
              href="/docs/new"
              onClick={onItemClick}
              sx={{
                width: 48,
                height: 48,
                backgroundColor: theme.palette.primary.main,
                color: 'white',
                '&:hover': {
                  backgroundColor: theme.palette.primary.dark,
                },
              }}
            >
              <Add />
            </IconButton>
          </Tooltip>
        ) : (
          <Link href="/docs/new" style={{ textDecoration: 'none', flex: 1 }} onClick={onItemClick}>
            <Button 
              variant="primary" 
              size="sm" 
              fullWidth 
              sx={{ 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
              }}
            >
              <Add sx={{ fontSize: 18 }} />
              New Document
            </Button>
          </Link>
        )}
      </Box>

      {/* Scrollable Content */}
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          p: isCollapsed && !isMobile ? 1 : 2,
        }}
      >
        {/* Navigation Items */}
        <List sx={{ p: 0, mb: 2 }}>
          {navigationItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href.split('?')[0]);
            return (
              <Box key={item.label}>
                {isCollapsed && !isMobile ? (
                  <Tooltip title={item.label} placement="right">
                    <Link href={item.href} style={{ textDecoration: 'none', color: 'inherit' }} onClick={onItemClick}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 48,
                          height: 48,
                          borderRadius: 2,
                          mb: 0.5,
                          backgroundColor: isActive 
                            ? alpha(theme.palette.primary.main, 0.1) 
                            : 'transparent',
                          color: isActive 
                            ? theme.palette.primary.main 
                            : theme.palette.text.secondary,
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          '&:hover': {
                            backgroundColor: isActive 
                              ? alpha(theme.palette.primary.main, 0.15) 
                              : alpha(theme.palette.action.hover, 0.1),
                          },
                        }}
                      >
                        {item.icon}
                      </Box>
                    </Link>
                  </Tooltip>
                ) : (
                  <Link href={item.href} style={{ textDecoration: 'none', color: 'inherit' }} onClick={onItemClick}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        px: 2,
                        py: 1,
                        borderRadius: 2,
                        mb: 0.5,
                        backgroundColor: isActive 
                          ? alpha(theme.palette.primary.main, 0.1) 
                          : 'transparent',
                        color: isActive 
                          ? theme.palette.primary.main 
                          : theme.palette.text.secondary,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        '&:hover': {
                          backgroundColor: isActive 
                            ? alpha(theme.palette.primary.main, 0.15) 
                            : alpha(theme.palette.action.hover, 0.1),
                        },
                      }}
                    >
                      <Box sx={{ mr: 2, display: 'flex', alignItems: 'center' }}>
                        {item.icon}
                      </Box>
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: isActive ? 600 : 400,
                          flex: 1,
                        }}
                      >
                        {item.label}
                      </Typography>
                      {item.count !== null && (
                        <Typography
                          variant="caption"
                          sx={{
                            color: theme.palette.text.secondary,
                            ml: 1,
                          }}
                        >
                          {item.count}
                        </Typography>
                      )}
                    </Box>
                  </Link>
                )}
              </Box>
            );
          })}
        </List>

        {/* Recent Documents Section */}
        {showDocumentList && (
          <>
            <Typography
              variant="caption"
              sx={{
                textTransform: 'uppercase',
                fontWeight: 600,
                color: theme.palette.text.secondary,
                letterSpacing: 1,
                px: 2,
                display: 'block',
                mb: 1,
                mt: 2,
              }}
            >
              Recent Documents
            </Typography>
            <List sx={{ p: 0 }}>
              {mockDocuments.map((doc) => {
                const isActive = pathname === `/${doc.id}` || pathname?.includes(`/${doc.id}`);
                return (
                  <SidebarDocumentItem
                    key={doc.id}
                    document={doc}
                    isActive={isActive}
                    isCollapsed={false}
                  />
                );
              })}
            </List>
          </>
        )}
        
        {/* Collapsed document icons (desktop only) */}
        {isCollapsed && !isMobile && mockDocuments.length > 0 && (
          <Box sx={{ mt: 1 }}>
            {mockDocuments.slice(0, 5).map((doc) => {
              const isActive = pathname === `/${doc.id}` || pathname?.includes(`/${doc.id}`);
              return (
                <SidebarDocumentItem
                  key={doc.id}
                  document={doc}
                  isActive={isActive}
                  isCollapsed={true}
                />
              );
            })}
          </Box>
        )}
      </Box>
    </Paper>
  );

  // Mobile: Drawer
  if (isMobile) {
    return (
      <Drawer
        anchor="left"
        open={isMobileOpen}
        onClose={closeMobileSidebar}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: sidebarWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        <SidebarContent onItemClick={closeMobileSidebar} />
      </Drawer>
    );
  }

  // Desktop/Tablet: Permanent sidebar
  return (
    <Box
      sx={{
        width: sidebarWidth,
        height: '100%',
        minHeight: '100%',
        flexShrink: 0,
        transition: 'width 0.2s ease-in-out',
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
      }}
    >
      <SidebarContent />
    </Box>
  );
}
