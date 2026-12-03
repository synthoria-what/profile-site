import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Stack,
  List,
  ListItem,
  Tabs,
  Tab,
  Chip,
  Backdrop,
  IconButton,
  CircularProgress,
  Button
} from '@mui/material';
import {
  School,
  WorkHistory,
  CheckCircle,
  Close,
  Download,
  Description,
  PictureAsPdf
} from '@mui/icons-material';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const EducationExperienceSection = ({ profile, activeTab = null, showTabs = true }) => {
  const [tabValue, setTabValue] = useState(activeTab !== null ? activeTab : 0);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [openOverlay, setOpenOverlay] = useState(false);

  useEffect(() => {
    if (tabValue === 2) {
      fetchCertificates();
    }
  }, [tabValue]);

  const fetchCertificates = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/certificates`);
      if (res.ok) {
        const data = await res.json();
        setCertificates(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      console.error('Failed to fetch certificates:', err);
      setCertificates([]);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        {/* Quick stats */}
        {showTabs && (
          <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap' }}>
            <Chip
              label={`${profile.experience[0]?.duration || 'Опыт'}`}
              icon={<WorkHistory />}
              variant="outlined"
            />
            <Chip
              label={profile.responseTime}
              icon={<CheckCircle />}
              variant="outlined"
            />
          </Stack>
        )}

        {/* Tabs */}
        {showTabs && (
          <Box sx={{ borderBottom: '1px solid #e0e0e0' }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              sx={{
                '& .MuiTabs-indicator': {
                  backgroundColor: '#1976d2'
                }
              }}
            >
              <Tab
                label="Образование"
                icon={<School />}
                iconPosition="start"
              />
              <Tab
                label="Опыт работы"
                icon={<WorkHistory />}
                iconPosition="start"
              />
              <Tab
                label="Достижения"
                icon={<CheckCircle />}
                iconPosition="start"
              />
            </Tabs>
          </Box>
        )}

        {/* Education Tab */}
        {tabValue === 0 && (
          <Box>
            {profile.education && profile.education.length > 0 ? (
              <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {profile.education.map((item) => (
                  <ListItem key={item.id} disablePadding>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        width: '100%',
                        border: '1px solid #e0e0e0',
                        bgcolor: '#fafafa',
                        borderRadius: 1,
                        '&:hover': {
                          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                          borderColor: '#d0d0d0'
                        }
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                            {item.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {item.year}{item.duration && ` · ${item.duration}`}
                          </Typography>
                        </Box>
                        <School sx={{ color: '#1976d2', fontSize: '1.2rem' }} />
                      </Box>
                    </Paper>
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography color="text.secondary">Информация об образовании не указана</Typography>
            )}
          </Box>
        )}

        {/* Experience Tab */}
        {tabValue === 1 && (
          <Box>
            {profile.experience && profile.experience.length > 0 ? (
              <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {profile.experience.map((item) => (
                  <ListItem key={item.id} disablePadding>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2.5,
                        width: '100%',
                        border: '1px solid #e0e0e0',
                        bgcolor: '#fafafa',
                        borderRadius: 1,
                        '&:hover': {
                          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                          borderColor: '#d0d0d0'
                        }
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                            {item.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {item.year}{item.duration && ` · ${item.duration}`}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                          {item.verified && (
                            <CheckCircle sx={{ color: '#4CAF50', fontSize: '1.2rem' }} />
                          )}
                          <WorkHistory sx={{ color: '#1976d2', fontSize: '1.2rem' }} />
                        </Box>
                      </Box>
                    </Paper>
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography color="text.secondary">Информация об опыте работы не указана</Typography>
            )}
          </Box>
        )}

        {/* Achievements/Certificates Tab */}
        {tabValue === 2 && (
          <Box>
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : certificates.length === 0 ? (
              <Typography color="text.secondary">Пока нет загруженных достижений</Typography>
            ) : (
              <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2 }}>
                {certificates.map((cert) => {
                  const isPdf = cert.mime_type === 'application/pdf';
                  const isDoc = cert.mime_type?.includes('word') || cert.filename?.endsWith('.docx');
                  const isImage = cert.mime_type?.startsWith('image/');

                  return (
                    <Box
                      key={cert.id}
                      sx={{
                        cursor: 'pointer',
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        transition: 'all 0.2s',
                        position: 'relative',
                        '&:hover': {
                          boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                          transform: 'translateY(-2px)'
                        }
                      }}
                      onClick={() => {
                        setSelectedCert(cert);
                        setOpenOverlay(true);
                      }}
                    >
                      {isImage ? (
                        <img
                          src={`${API_URL}/api/certificates/${cert.id}`}
                          alt={cert.filename}
                          style={{
                            width: '150px',
                            height: '150px',
                            objectFit: 'contain',
                            padding: '8px',
                            backgroundColor: '#fafafa'
                          }}
                        />
                      ) : isPdf ? (
                        <Box
                          sx={{
                            width: '150px',
                            height: '150px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: '#fafafa',
                            gap: 1
                          }}
                        >
                          <PictureAsPdf sx={{ fontSize: '48px', color: '#d32f2f' }} />
                          <Typography variant="caption" sx={{ textAlign: 'center', px: 1 }}>
                            {cert.filename}
                          </Typography>
                        </Box>
                      ) : isDoc ? (
                        <Box
                          sx={{
                            width: '150px',
                            height: '150px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: '#fafafa',
                            gap: 1
                          }}
                        >
                          <Description sx={{ fontSize: '48px', color: '#1976d2' }} />
                          <Typography variant="caption" sx={{ textAlign: 'center', px: 1 }}>
                            {cert.filename}
                          </Typography>
                        </Box>
                      ) : null}
                    </Box>
                  );
                })}
              </Box>
            )}

            {/* Full screen overlay */}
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
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: 2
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
                    '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' },
                    zIndex: 10
                  }}
                  onClick={() => setOpenOverlay(false)}
                >
                  <Close />
                </IconButton>

                {selectedCert && (
                  <>
                    {selectedCert.mime_type?.startsWith('image/') ? (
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
                    ) : selectedCert.mime_type === 'application/pdf' ? (
                      <Box
                        sx={{
                          bgcolor: 'white',
                          borderRadius: '8px',
                          p: 3,
                          textAlign: 'center',
                          maxWidth: '90vw',
                          maxHeight: '85vh'
                        }}
                      >
                        <PictureAsPdf sx={{ fontSize: '64px', color: '#d32f2f', mb: 2 }} />
                        <Typography variant="h6" sx={{ mb: 2 }}>
                          {selectedCert.filename}
                        </Typography>
                        <Button
                          variant="contained"
                          href={`${API_URL}/api/certificates/${selectedCert.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{ bgcolor: '#d32f2f', color: 'white', '&:hover': { bgcolor: '#b71c1c' }, textTransform: 'none' }}
                          startIcon={<Download />}
                        >
                          Открыть PDF
                        </Button>
                      </Box>
                    ) : (
                      <Box
                        sx={{
                          bgcolor: 'white',
                          borderRadius: '8px',
                          p: 3,
                          textAlign: 'center'
                        }}
                      >
                        <Description sx={{ fontSize: '64px', color: '#1976d2', mb: 2 }} />
                        <Typography variant="h6" sx={{ mb: 2 }}>
                          {selectedCert.filename}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                          <Button
                            variant="contained"
                            href={`${API_URL}/api/certificates/${selectedCert.id}`}
                            download={selectedCert.filename}
                            sx={{ bgcolor: '#1976d2', color: 'white', '&:hover': { bgcolor: '#1565c0' }, textTransform: 'none' }}
                            startIcon={<Download />}
                          >
                            Скачать
                          </Button>
                        </Box>
                      </Box>
                    )}
                  </>
                )}
              </Box>
            </Backdrop>
          </Box>
        )}
      </Stack>
    </Container>
  );
};
