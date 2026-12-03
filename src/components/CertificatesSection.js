import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Stack,
  Button,
  Card,
  CardContent,
  IconButton,
  Alert,
  CircularProgress,
  ImageList,
  ImageListItem,
  Backdrop,
  LinearProgress
} from '@mui/material';
import {
  CloudUpload,
  Close,
  Delete,
  InsertDriveFile,
  PictureAsPdf,
  Description,
  Image
} from '@mui/icons-material';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const CertificatesSection = ({ isAdmin, token }) => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [selectedCert, setSelectedCert] = useState(null);
  const [openOverlay, setOpenOverlay] = useState(false);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/api/certificates`);
      if (!res.ok) throw new Error('Failed to fetch certificates');
      const data = await res.json();
      setCertificates(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
      setCertificates([]);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setError('');

    try {
      for (const file of files) {
        const reader = new FileReader();
        reader.onload = async () => {
          const base64 = reader.result.split(',')[1];
          const res = await fetch(`${API_URL}/api/certificates`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              filename: file.name,
              size: file.size,
              data: base64,
              mimeType: file.type
            })
          });

          if (!res.ok) throw new Error('Upload failed');
        };
        reader.readAsDataURL(file);
      }

      setTimeout(() => {
        fetchCertificates();
        setUploading(false);
      }, 1000);
    } catch (err) {
      setError('Ошибка при загрузке');
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить документ?')) return;

    try {
      const res = await fetch(`${API_URL}/api/certificates/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error('Delete failed');
      setCertificates(certificates.filter(c => c.id !== id));
    } catch (err) {
      setError('Ошибка при удалении');
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  if (!isAdmin && certificates.length === 0) {
    return null;
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
            Дипломы и сертификаты
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {certificates.length} документов
          </Typography>
        </Box>

        {error && <Alert severity="error">{error}</Alert>}
        {uploading && <LinearProgress />}

        {isAdmin ? (
          <>
            <Box>
              <input
                accept="image/*,.pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                style={{ display: 'none' }}
                id="cert-upload"
                multiple
                type="file"
                onChange={handleImageUpload}
                disabled={uploading}
              />
              <label htmlFor="cert-upload">
                <Button
                  variant="contained"
                  component="span"
                  startIcon={<CloudUpload />}
                  disabled={uploading}
                >
                  {uploading ? 'Загрузка...' : 'Загрузить документы'}
                </Button>
              </label>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                Поддерживаются: изображения (JPG, PNG), PDF, DOCX
              </Typography>
            </Box>

            {loading ? (
              <CircularProgress />
            ) : certificates.length === 0 ? (
              <Paper sx={{ p: 4, textAlign: 'center', bgcolor: '#f5f5f5' }}>
                <Typography color="text.secondary">
                  Пока нет документов
                </Typography>
              </Paper>
            ) : (
              <Stack spacing={2}>
                {certificates.map((cert) => {
                  const isPdf = cert.mime_type === 'application/pdf';
                  const isDoc = cert.mime_type?.includes('word') || cert.filename?.endsWith('.docx');
                  const isImage = cert.mime_type?.startsWith('image/');

                  let icon = <InsertDriveFile sx={{ fontSize: 40, color: '#1976d2' }} />;
                  if (isPdf) icon = <PictureAsPdf sx={{ fontSize: 40, color: '#d32f2f' }} />;
                  if (isDoc) icon = <Description sx={{ fontSize: 40, color: '#1976d2' }} />;
                  if (isImage) icon = <Image sx={{ fontSize: 40, color: '#4CAF50' }} />;

                  return (
                    <Card key={cert.id}>
                      <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          {icon}
                          <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                              {cert.filename}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {formatFileSize(cert.size)}
                            </Typography>
                          </Box>
                        </Box>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(cert.id)}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </CardContent>
                    </Card>
                  );
                })}
              </Stack>
            )}
          </>
        ) : (
          <>
            {loading ? (
              <CircularProgress />
            ) : (
              <ImageList cols={{ xs: 1, sm: 2, md: 3 }} gap={16}>
                {certificates.map((cert) => (
                  <ImageListItem
                    key={cert.id}
                    sx={{ cursor: 'pointer' }}
                    onClick={() => {
                      setSelectedCert(cert);
                      setOpenOverlay(true);
                    }}
                  >
                    <img
                      src={`${API_URL}/api/certificates/${cert.id}`}
                      alt={cert.filename}
                      style={{ borderRadius: '8px', width: '100%', height: '200px', objectFit: 'cover' }}
                    />
                  </ImageListItem>
                ))}
              </ImageList>
            )}

            <Backdrop
              sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backdropFilter: 'blur(5px)' }}
              open={openOverlay}
              onClick={() => setOpenOverlay(false)}
            >
              <Box
                sx={{
                  position: 'relative',
                  maxWidth: '90vw',
                  maxHeight: '90vh',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <IconButton
                  sx={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    bgcolor: 'rgba(0,0,0,0.5)',
                    color: 'white',
                    '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' }
                  }}
                  onClick={() => setOpenOverlay(false)}
                >
                  <Close />
                </IconButton>

                {selectedCert && (
                  <img
                    src={`${API_URL}/api/certificates/${selectedCert.id}`}
                    alt={selectedCert.filename}
                    style={{
                      maxWidth: '90vw',
                      maxHeight: '85vh',
                      borderRadius: '8px',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                    }}
                  />
                )}
              </Box>
            </Backdrop>
          </>
        )}
      </Stack>
    </Container>
  );
};
