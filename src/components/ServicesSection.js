import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Stack
} from '@mui/material';
import { config } from '../config';

export const ServicesSection = ({ services }) => {
  const getServicePrice = (serviceName, originalPrice) => {
    const configPrice = config.servicePrices[serviceName];
    if (configPrice !== undefined) {
      return configPrice || 'По договоренности';
    }
    return originalPrice;
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
          Услуги и цены
        </Typography>

        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  Услуга
                </TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  Описание
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  Цена
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {services.map((service, index) => (
                <TableRow
                  key={service.id}
                  sx={{
                    '&:last-child td': { borderBottom: 0 },
                    '&:hover': { bgcolor: '#fafafa' }
                  }}
                >
                  <TableCell sx={{ fontWeight: 600, py: 2.5 }}>
                    {service.name}
                  </TableCell>
                  <TableCell sx={{ color: '#666', py: 2.5 }}>
                    {service.description}
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600, py: 2.5 }}>
                    {getServicePrice(service.name, service.price)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Typography variant="body2" color="text.secondary">
          Первое занятие можно провести как пробное. Уточните детали при записи.
        </Typography>
      </Stack>
    </Container>
  );
};
