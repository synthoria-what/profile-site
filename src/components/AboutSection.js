import React from 'react';
import {
  Container,
  Typography,
  Box,
  Stack
} from '@mui/material';

export const AboutSection = ({ profile }) => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={4}>
        {/* Main about text */}
        <Box>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            О преподавателе
          </Typography>
          <Typography
            variant="body1"
            sx={{
              lineHeight: 1.8,
              color: '#333',
              whiteSpace: 'pre-wrap'
            }}
          >
            {profile.about}
          </Typography>
        </Box>
      </Stack>
    </Container>
  );
};
