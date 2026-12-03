import React from 'react';
import {
  Box,
  Container,
  Typography,
  Stack,
  Link,
  Divider
} from '@mui/material';
import { profileData } from '../data/profileData';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { contact } = profileData;

  return (
    <Box sx={{ bgcolor: '#f5f5f5', mt: 6, borderTop: '1px solid #e0e0e0' }}>
      <Container maxWidth="lg">
        <Stack spacing={3} sx={{ py: 4 }}>
          {/* Main footer content */}
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} justifyContent="space-between">
            {/* Info section */}
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
                Елена Владимировна Кравченко
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Доцент, кандидат исторических наук
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Стаж: 15 лет (МБОУ, СПО, ВУЗ)
              </Typography>
            </Box>

            {/* Quick links */}
            <Stack spacing={1}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                Навигация
              </Typography>
              <Link href="#about" underline="hover" color="text.secondary">
                О преподавателе
              </Link>
              <Link href="#services" underline="hover" color="text.secondary">
                Услуги
              </Link>
              <Link href="#reviews" underline="hover" color="text.secondary">
                Отзывы
              </Link>
            </Stack>

            {/* Contact info */}
            <Stack spacing={1}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                Контакты
              </Typography>
              <Link href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} underline="hover" color="text.secondary">
                {contact.phone}
              </Link>
              <Link href={contact.vk} target="_blank" rel="noopener" underline="hover" color="text.secondary">
                ВКонтакте
              </Link>
              <Link href={contact.max} target="_blank" rel="noopener" underline="hover" color="text.secondary">
                MAX
              </Link>
            </Stack>
          </Stack>

          <Divider />

          {/* Bottom footer */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="caption" color="text.secondary">
              © {currentYear} Профиль преподавателя. Все права защищены.
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Разработано с React + Material-UI
            </Typography>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};
