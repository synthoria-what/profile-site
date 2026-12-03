import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Stack,
  Rating,
  Chip,
  Grid,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
  MenuItem,
  Select,
  FormControl,
  InputLabel
} from '@mui/material';
import { profileData } from '../data/profileData';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const ReviewsSection = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [formData, setFormData] = useState({
    username: '',
    stars: 5,
    service: '',
    text: ''
  });

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_URL}/api/reviews`);
      if (!res.ok) throw new Error('Failed to fetch reviews');

      const data = await res.json();
      setReviews(data);
    } catch (err) {
      setError(err.message);
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = () => {
    setSubmitError('');
    setSubmitSuccess(false);
    setFormData({ username: '', stars: 5, service: '', text: '' });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (e) => {
    setFormData(prev => ({ ...prev, service: e.target.value }));
  };

  const handleSubmitReview = async () => {
    if (!formData.username.trim() || !formData.service.trim() || !formData.text.trim()) {
      setSubmitError('Заполните все поля');
      return;
    }

    if (formData.text.length < 10) {
      setSubmitError('Отзыв должен быть минимум 10 символов');
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      const res = await fetch(`${API_URL}/api/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to submit review');
      }

      setSubmitSuccess(true);
      setFormData({ username: '', stars: 5, service: '', text: '' });
      setTimeout(() => {
        setOpenDialog(false);
        setSubmitSuccess(false);
      }, 1500);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length).toFixed(2)
      : 0;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
              Отзывы
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {reviews.length} отзывов
              {reviews.length > 0 && ` · средняя оценка ${averageRating}`}
            </Typography>
          </Box>
          <Button variant="contained" onClick={handleOpenDialog}>
            Оставить отзыв
          </Button>
        </Box>

        {error && <Alert severity="error">{error}</Alert>}

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : reviews.length === 0 ? (
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Typography color="text.secondary">
              Пока нет опубликованных отзывов
            </Typography>
          </Paper>
        ) : (
          <Grid container spacing={2}>
            {reviews.map((review) => (
              <Grid item xs={12} md={6} key={review.id}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    border: '1px solid #e0e0e0',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    '&:hover': {
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                      borderColor: '#d0d0d0'
                    }
                  }}
                >
                  {/* Rating and date */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Rating value={review.stars} readOnly size="small" />
                    <Typography variant="caption" color="text.secondary">
                      {formatDate(review.created_at)}
                    </Typography>
                  </Box>

                  {/* Reviewer info */}
                  <Stack spacing={0.5}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {review.username}
                    </Typography>
                    <Chip
                      label={review.service}
                      size="small"
                      variant="outlined"
                      sx={{ width: 'fit-content' }}
                    />
                  </Stack>

                  {/* Review text */}
                  <Typography variant="body2" sx={{ lineHeight: 1.6, color: '#333' }}>
                    {review.text}
                  </Typography>

                  {/* Response */}
                  {review.response && (
                    <Box
                      sx={{
                        pt: 2,
                        borderTop: '1px solid #e0e0e0',
                        bgcolor: '#f9f9f9',
                        p: 2,
                        borderRadius: 1,
                        mt: 1
                      }}
                    >
                      <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 0.5 }}>
                        Ответ преподавателя
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#666' }}>
                        {review.response}
                      </Typography>
                    </Box>
                  )}
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}
      </Stack>

      {/* Review submission dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Оставить отзыв</DialogTitle>
        <DialogContent sx={{ pt: 2, minHeight: '300px' }}>
          {submitSuccess ? (
            <Box sx={{ py: 6, textAlign: 'center' }}>
              <Alert severity="success" sx={{ mb: 2 }}>
                Спасибо! Отзыв отправлен на модерацию
              </Alert>
              <Typography color="text.secondary">
                Отзыв будет опубликован после проверки
              </Typography>
            </Box>
          ) : (
            <Stack spacing={2}>
              {submitError && (
                <Alert severity="error">{submitError}</Alert>
              )}

              <TextField
                fullWidth
                label="Ваше имя"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                disabled={submitting}
                inputProps={{ maxLength: 100 }}
              />

              <Box>
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                  Оценка
                </Typography>
                <Rating
                  value={formData.stars}
                  onChange={(e, newValue) => setFormData(prev => ({ ...prev, stars: newValue }))}
                  disabled={submitting}
                />
              </Box>

              <FormControl fullWidth disabled={submitting}>
                <InputLabel>Услуга</InputLabel>
                <Select
                  value={formData.service}
                  label="Услуга"
                  onChange={handleServiceChange}
                >
                  {profileData.services.map(service => (
                    <MenuItem key={service.id} value={service.name}>
                      {service.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <TextField
                fullWidth
                multiline
                rows={5}
                label="Ваш отзыв"
                name="text"
                value={formData.text}
                onChange={handleInputChange}
                disabled={submitting}
                placeholder="Поделитесь вашим опытом..."
                inputProps={{ maxLength: 2000 }}
              />

              <Typography variant="caption" color="text.secondary">
                {formData.text.length} / 2000 символов
              </Typography>
            </Stack>
          )}
        </DialogContent>
        {!submitSuccess && (
          <DialogActions>
            <Button onClick={handleCloseDialog} disabled={submitting}>
              Отмена
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmitReview}
              disabled={submitting}
            >
              {submitting ? <CircularProgress size={24} /> : 'Отправить'}
            </Button>
          </DialogActions>
        )}
        {submitSuccess && (
          <DialogActions>
            <Button onClick={handleCloseDialog} variant="contained">
              Закрыть
            </Button>
          </DialogActions>
        )}
      </Dialog>
    </Container>
  );
};

