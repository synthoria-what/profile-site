import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  Typography,
  Box,
  MenuItem,
  Alert
} from '@mui/material';

export const BookingModal = ({ open, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Испанский язык',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const services = [
    'Испанский язык',
    'Подготовка к экзаменам',
    'Подготовка к олимпиадам'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Пожалуйста, заполните все обязательные поля');
      return;
    }

    // Here you would typically send the data to a backend
    console.log('Booking submitted:', formData);
    setSubmitted(true);

    // Reset after 2 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Испанский язык',
        message: ''
      });
      onClose();
    }, 2000);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
        Запись на урок
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {submitted ? (
          <Box sx={{ py: 3, textAlign: 'center' }}>
            <Alert severity="success" sx={{ mb: 2 }}>
              Спасибо за запрос!
            </Alert>
            <Typography variant="body2" color="text.secondary">
              Преподаватель свяжется с вами в ближайшее время
            </Typography>
          </Box>
        ) : (
          <Stack spacing={2}>
            <TextField
              label="Ваше имя"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              required
              variant="outlined"
            />

            <TextField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              required
              variant="outlined"
            />

            <TextField
              label="Телефон"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              fullWidth
              required
              variant="outlined"
            />

            <TextField
              select
              label="Выберите услугу"
              name="service"
              value={formData.service}
              onChange={handleChange}
              fullWidth
              variant="outlined"
            >
              {services.map(service => (
                <MenuItem key={service} value={service}>
                  {service}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Сообщение"
              name="message"
              value={formData.message}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              placeholder="Расскажите о ваших целях и уровне владения языком"
              variant="outlined"
            />
          </Stack>
        )}
      </DialogContent>

      {!submitted && (
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button onClick={onClose} variant="outlined">
            Отмена
          </Button>
          <Button onClick={handleSubmit} variant="contained">
            Отправить
          </Button>
        </DialogActions>
      )}
    </Dialog>
  );
};
