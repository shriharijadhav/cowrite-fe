import Link from 'next/link';
import { Box, Container, Typography, useTheme } from '@mui/material';

export default function Footer() {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        py: 4,
        borderTop: `1px solid ${theme.palette.divider}`,
        backgroundColor: theme.palette.mode === 'light' ? '#F9FAFB' : '#1F2937',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            flexWrap: 'wrap',
          }}
        >
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 0' }, minWidth: { md: 0 } }}>
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                CoWrite
              </Typography>
            </Link>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
              Collaborative writing made simple.
            </Typography>
          </Box>
          
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 0' }, minWidth: { md: 0 } }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Product
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link
                href="/docs"
                style={{
                  textDecoration: 'none',
                  color: theme.palette.text.secondary,
                  fontSize: '0.875rem',
                }}
              >
                Documents
              </Link>
              <Link
                href="/profile"
                style={{
                  textDecoration: 'none',
                  color: theme.palette.text.secondary,
                  fontSize: '0.875rem',
                }}
              >
                Profile
              </Link>
            </Box>
          </Box>
          
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 0' }, minWidth: { md: 0 } }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
              Legal
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link
                href="#"
                style={{
                  textDecoration: 'none',
                  color: theme.palette.text.secondary,
                  fontSize: '0.875rem',
                }}
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                style={{
                  textDecoration: 'none',
                  color: theme.palette.text.secondary,
                  fontSize: '0.875rem',
                }}
              >
                Terms of Service
              </Link>
            </Box>
          </Box>
        </Box>
        
        <Box
          sx={{
            mt: 4,
            pt: 4,
            borderTop: `1px solid ${theme.palette.divider}`,
            textAlign: 'center',
          }}
        >
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            &copy; {new Date().getFullYear()} CoWrite. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
