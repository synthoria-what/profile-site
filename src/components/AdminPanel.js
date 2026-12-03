import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Button,
  TextField,
  Typography,
  Stack,
  Card,
  CardContent,
  CardActions,
  Rating,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  MenuItem,
  Select,
  FormControl,
  InputLabel
} from '@mui/material';
import { Delete, PublicRounded, Block } from '@mui/icons-material';
import { CertificatesSection } from './CertificatesSection';
import { profileData } from '../data/profileData';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const AdminPanel = ({ onLogout }) => {
  const [token, setToken] = useState(sessionStorage.getItem('admin_token'));
  const [password, setPassword] = useState('');
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loginError, setLoginError] = useState('');
  const [tabValue, setTabValue] = useState(0);
  const [serviceFilter, setServiceFilter] = useState('');

  // Dialog state for publishing with response
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);
  const [responseText, setResponseText] = useState('');

  // Fetch reviews when token is available
  useEffect(() => {
    if (token) {
      fetchReviews();
    }
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLoginError('');

    try {
      const res = await fetch(`${API_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      if (!res.ok) {
        throw new Error('Invalid password');
      }

      const data = await res.json();
      sessionStorage.setItem('admin_token', data.token);
      setToken(data.token);
      setPassword('');
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_URL}/api/admin/reviews`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!res.ok) {
        if (res.status === 403) {
          setToken(null);
          sessionStorage.removeItem('admin_token');
          return;
        }
        throw new Error('Failed to fetch reviews');
      }

      const data = await res.json();
      setReviews(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/admin/reviews/${id}/publish`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ response: responseText })
      });

      if (!res.ok) throw new Error('Failed to publish');

      setReviews(reviews.map(r => r.id === id ? { ...r, status: 'published', response: responseText || null } : r));
      setOpenDialog(false);
      setSelectedReview(null);
      setResponseText('');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleReject = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/admin/reviews/${id}/reject`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!res.ok) throw new Error('Failed to reject');

      setReviews(reviews.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review?')) return;

    try {
      const res = await fetch(`${API_URL}/api/admin/reviews/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!res.ok) throw new Error('Failed to delete');

      setReviews(reviews.filter(r => r.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogoutClick = () => {
    setToken(null);
    sessionStorage.removeItem('admin_token');
    onLogout();
  };

  // Login form
  if (!token) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5', display: 'flex', alignItems: 'center' }}>
        <Container maxWidth="sm">
          <Paper sx={{ p: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
              Вход администратора
            </Typography>

            {loginError && <Alert severity="error" sx={{ mb: 2 }}>{loginError}</Alert>}

            <form onSubmit={handleLogin}>
              <TextField
                fullWidth
                type="password"
                label="Пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                sx={{ mb: 2 }}
              />

              <Button
                fullWidth
                variant="contained"
                type="submit"
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} /> : 'Вход'}
              </Button>
            </form>
          </Paper>
        </Container>
      </Box>
    );
  }

  // Admin panel
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5', py: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Админ-панель
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" onClick={fetchReviews} disabled={loading}>
              Обновить
            </Button>
            <Button variant="outlined" color="error" onClick={handleLogoutClick}>
              Выход
            </Button>
          </Stack>
        </Box>

        {/* Tabs */}
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{ mb: 3, bgcolor: 'white', borderRadius: 1 }}
        >
          <Tab label="Модерация отзывов" />
          <Tab label="Дипломы и сертификаты" />
        </Tabs>

        {/* Tab 1: Reviews */}
        {tabValue === 0 && (
          <>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            {loading && <CircularProgress />}

            {/* Service filter */}
            <FormControl sx={{ mb: 2, minWidth: 200 }}>
              <InputLabel>Фильтр по услуге</InputLabel>
              <Select
                value={serviceFilter}
                label="Фильтр по услуге"
                onChange={(e) => setServiceFilter(e.target.value)}
              >
                <MenuItem value="">Все услуги</MenuItem>
                {profileData.services.map(service => (
                  <MenuItem key={service.id} value={service.name}>
                    {service.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Stack spacing={2}>
          {reviews
            .filter(review => !serviceFilter || review.service === serviceFilter)
            .map((review) => (
            <Card key={review.id}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {review.username}
                  </Typography>
                  <Box sx={{
                    px: 1,
                    py: 0.5,
                    bgcolor: review.status === 'published' ? '#c8e6c9' : review.status === 'pending' ? '#fff3cd' : '#ffcdd2',
                    borderRadius: 1,
                    fontSize: '0.75rem'
                  }}>
                    {review.status === 'published' ? 'Опубл.' : review.status === 'pending' ? 'На модер.' : 'Отклон.'}
                  </Box>
                </Box>

                <Stack direction="row" spacing={2} sx={{ mb: 1 }}>
                  <Rating value={review.stars} readOnly size="small" />
                  <Typography variant="body2" color="text.secondary">
                    {review.service}
                  </Typography>
                </Stack>

                <Typography variant="body2" sx={{ mb: 2 }}>
                  {review.text}
                </Typography>

                {review.response && (
                  <Box sx={{ bgcolor: '#f5f5f5', p: 2, borderRadius: 1, mb: 2 }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Ответ:
                    </Typography>
                    <Typography variant="body2">
                      {review.response}
                    </Typography>
                  </Box>
                )}

                <Typography variant="caption" color="text.secondary">
                  {new Date(review.created_at).toLocaleDateString('ru-RU')}
                </Typography>
              </CardContent>

              <CardActions sx={{ gap: 1 }}>
                {review.status !== 'published' && (
                  <Button
                    size="small"
                    startIcon={<PublicRounded />}
                    onClick={() => {
                      setSelectedReview(review);
                      setResponseText('');
                      setOpenDialog(true);
                    }}
                  >
                    Опубл.
                  </Button>
                )}

                {review.status === 'pending' && (
                  <Button
                    size="small"
                    color="error"
                    startIcon={<Block />}
                    onClick={() => handleReject(review.id)}
                  >
                    Отклон.
                  </Button>
                )}

                <Button
                  size="small"
                  color="error"
                  startIcon={<Delete />}
                  onClick={() => handleDelete(review.id)}
                >
                  Удал.
                </Button>
              </CardActions>
            </Card>
          ))}
        </Stack>

        {/* Dialog for publishing with response */}
        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Опубликовать отзыв</DialogTitle>
          <DialogContent sx={{ pt: 2 }}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Ответ (опционально)"
              placeholder="Спасибо за отзыв..."
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Отмена</Button>
            <Button
              variant="contained"
              onClick={() => handlePublish(selectedReview.id)}
            >
              Опубликовать
            </Button>
          </DialogActions>
        </Dialog>
          </>
        )}

        {/* Tab 2: Certificates */}
        {tabValue === 1 && (
          <CertificatesSection isAdmin={true} token={token} />
        )}
      </Container>
    </Box>
  );
};

