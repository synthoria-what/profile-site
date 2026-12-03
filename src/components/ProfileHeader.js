import React from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Avatar,
  Rating,
  Chip,
  Grid,
  Stack
} from '@mui/material';
import {
  School,
  VerifiedUser,
  Schedule,
  LocationOn
} from '@mui/icons-material';
import { config } from '../config';

export const ProfileHeader = ({ profile, onBooking }) => {
  return (
    <Paper elevation={0} sx={{ bgcolor: '#f5f5f5', py: 4, mb: 4 }}>
      <Container maxWidth="lg">
        <Grid container spacing={3} alignItems="flex-start">
          {/* Avatar and basic info */}
          <Grid item xs={12} sm="auto">
            <Avatar
              src={config.profilePhoto}
              sx={{
                width: 160,
                height: 160,
                bgcolor: '#1976d2',
                fontSize: '3rem',
                fontWeight: 700
              }}
            >
              {profile.name
                .split(' ')
                .slice(0, 2)
                .map(n => n[0])
                .join('')}
            </Avatar>
          </Grid>

          <Grid item xs={12} sm>
            <Stack spacing={1}>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
                {profile.name}
              </Typography>

              <Typography variant="subtitle1" color="text.secondary">
                {profile.role}
              </Typography>

              {/* Rating and reviews */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Rating value={profile.rating} precision={0.1} readOnly size="small" />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {profile.rating.toFixed(2)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {profile.reviewCount} отзывов
                </Typography>
              </Box>

              {/* Status and verification */}
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                <Chip
                  icon={<Schedule />}
                  label={profile.status}
                  size="small"
                  variant="outlined"
                />
                <Chip
                  icon={<VerifiedUser />}
                  label="Паспорт проверен"
                  size="small"
                  variant="outlined"
                  color="success"
                />
              </Stack>

              {/* Quick info */}
              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Регион
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {profile.region}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Формат
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {profile.format}
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Grid>

          {/* CTA Button */}
          <Grid item xs={12} sm="auto" sx={{ display: 'flex', alignItems: 'center' }}>
            <Button
              variant="contained"
              size="large"
              onClick={onBooking}
              sx={{
                px: 3,
                py: 1.5,
                fontWeight: 600,
                fontSize: '1rem'
              }}
            >
              Записаться на урок
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Paper>
  );
};
