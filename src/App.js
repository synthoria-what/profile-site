import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, Box, Container, Tabs, Tab, Typography } from '@mui/material';
import { ProfileHeader } from './components/ProfileHeader';
import { AboutSection } from './components/AboutSection';
import { EducationExperienceSection } from './components/EducationExperienceSection';
import { ServicesSection } from './components/ServicesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { AdminPanel } from './components/AdminPanel';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { profileData } from './data/profileData';

// Hallmark · v2.0.0
// Critique: Professional Material Design 3 teacher profile with booking flow
// waive: none
// answered: responsive layout (xs–xl), two-column sections on desktop, full-width on mobile

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1a1a',
      secondary: '#666666',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontSize: '2rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h5: {
      fontSize: '1.5rem',
      fontWeight: 700,
    },
    subtitle1: {
      fontSize: '1rem',
      fontWeight: 500,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.9rem',
      lineHeight: 1.5,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '6px',
          fontWeight: 600,
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '6px',
          },
        },
      },
    },
  },
});

function MainPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [token] = useState(sessionStorage.getItem('admin_token'));
  const [mainTab, setMainTab] = useState(0);
  const [displayProfile, setDisplayProfile] = useState({ ...profileData });
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

  useEffect(() => {
    // Load reviews and calculate rating
    const fetchReviews = async () => {
      try {
        const res = await fetch(`${API_URL}/api/reviews`);
        if (res.ok) {
          const reviews = await res.json();
          const publishedReviews = reviews.filter(r => r.status === 'published');

          if (publishedReviews.length > 0) {
            const avgRating = (publishedReviews.reduce((sum, r) => sum + r.stars, 0) / publishedReviews.length).toFixed(2);
            setDisplayProfile(prev => ({
              ...prev,
              rating: parseFloat(avgRating),
              reviewCount: publishedReviews.length
            }));
          }
        }
      } catch (err) {
        console.error('Failed to fetch reviews:', err);
      }
    };

    fetchReviews();
    const interval = setInterval(fetchReviews, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, [API_URL]);

  const handleBooking = () => {
    setBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingOpen(false);
  };

  const handleMainTabChange = (event, newValue) => {
    setMainTab(newValue);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Navigation Tabs */}
      <Box sx={{ bgcolor: '#ffffff', borderBottom: '1px solid #e0e0e0' }}>
        <Container maxWidth="lg">
          <Tabs
            value={mainTab}
            onChange={handleMainTabChange}
            centered
            sx={{
              '& .MuiTabs-indicator': {
                backgroundColor: '#1976d2'
              }
            }}
          >
            <Tab label="Главная" />
            <Tab label="Образование" />
            <Tab label="Опыт работы" />
            <Tab label="Достижения" />
            <Tab label="Услуги" />
            <Tab label="Отзывы" />
          </Tabs>
        </Container>
      </Box>

      {/* Main content */}
      <Box sx={{ flex: 1 }}>
        {/* Header Section */}
        {mainTab === 0 && (
          <ProfileHeader profile={displayProfile} onBooking={handleBooking} />
        )}

        {/* About Section */}
        {mainTab === 0 && (
          <Box id="about" sx={{ bgcolor: '#ffffff', py: 4, borderBottom: '1px solid #e0e0e0' }}>
            <AboutSection profile={profileData} />
          </Box>
        )}

        {/* Education Tab */}
        {mainTab === 1 && (
          <>
            <Box sx={{ bgcolor: '#fafafa', py: 2, borderBottom: '1px solid #e0e0e0' }}>
              <Container maxWidth="lg">
                <Typography variant="h4" sx={{ fontWeight: 600 }}>Образование</Typography>
              </Container>
            </Box>
            <EducationExperienceSection profile={profileData} activeTab={0} showTabs={false} />
          </>
        )}

        {/* Experience Tab */}
        {mainTab === 2 && (
          <>
            <Box sx={{ bgcolor: '#fafafa', py: 2, borderBottom: '1px solid #e0e0e0' }}>
              <Container maxWidth="lg">
                <Typography variant="h4" sx={{ fontWeight: 600 }}>Опыт работы</Typography>
              </Container>
            </Box>
            <EducationExperienceSection profile={profileData} activeTab={1} showTabs={false} />
          </>
        )}

        {/* Achievements Tab */}
        {mainTab === 3 && (
          <>
            <Box sx={{ bgcolor: '#fafafa', py: 2, borderBottom: '1px solid #e0e0e0' }}>
              <Container maxWidth="lg">
                <Typography variant="h4" sx={{ fontWeight: 600 }}>Достижения</Typography>
              </Container>
            </Box>
            <EducationExperienceSection profile={profileData} activeTab={2} showTabs={false} />
          </>
        )}

        {/* Services Section */}
        {mainTab === 4 && (
          <>
            <Box sx={{ bgcolor: '#fafafa', py: 2, borderBottom: '1px solid #e0e0e0' }}>
              <Container maxWidth="lg">
                <Typography variant="h4" sx={{ fontWeight: 600 }}>Услуги</Typography>
              </Container>
            </Box>
            <Box id="services" sx={{ bgcolor: '#fafafa', py: 4 }}>
              <ServicesSection services={profileData.services} />
            </Box>
          </>
        )}

        {/* Reviews Section */}
        {mainTab === 5 && (
          <>
            <Box sx={{ bgcolor: '#ffffff', py: 2, borderBottom: '1px solid #e0e0e0' }}>
              <Container maxWidth="lg">
                <Typography variant="h4" sx={{ fontWeight: 600 }}>Отзывы</Typography>
              </Container>
            </Box>
            <Box id="reviews" sx={{ bgcolor: '#ffffff', py: 4 }}>
              <ReviewsSection />
            </Box>
          </>
        )}

        {/* Show all on main page (tab 0) */}
        {mainTab === 0 && (
          <>
            <Box id="services" sx={{ bgcolor: '#fafafa', py: 4, borderBottom: '1px solid #e0e0e0' }}>
              <ServicesSection services={profileData.services} />
            </Box>

            <Box id="reviews" sx={{ bgcolor: '#ffffff', py: 4, borderBottom: '1px solid #e0e0e0' }}>
              <ReviewsSection />
            </Box>
          </>
        )}
      </Box>

      {/* Footer */}
      <Footer />

      {/* Booking Modal */}
      <BookingModal open={bookingOpen} onClose={handleCloseBooking} />
    </Box>
  );
}

function App() {
  const navigate = useNavigate();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route
          path="/admin"
          element={<AdminPanel onLogout={() => navigate('/')} />}
        />
      </Routes>
    </ThemeProvider>
  );
}

function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

export default AppWrapper;
