import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Paper,
  Fade,
  useTheme,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
} from '@mui/material';
import NextLink from 'next/link';
import { Launch as LaunchIcon, MenuBook as BookIcon } from '@mui/icons-material';
import { books, testimonials } from '../src/data/books';

// Helper function to get or create visitor ID
const getOrCreateVisitorId = () => {
  let visitorId = localStorage.getItem('visitorId');
  if (!visitorId) {
    visitorId = 'v_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('visitorId', visitorId);
  }
  return visitorId;
};

// Helper function to track generic link clicks
const trackGenericLink = async (linkType: 'amazon' | 'google_play' | 'apple', destination: string) => {
  const visitorId = getOrCreateVisitorId();
  const withGeo = localStorage.getItem('cookiesAccepted');
  
  try {
    await fetch('/track-generic-link', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        visitorId,
        linkType,
        destination,
        withGeo
      }),
    });
  } catch (error) {
    console.error('Failed to track link click:', error);
  }
};

const Home: React.FC = () => {
  const theme = useTheme();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Rotate testimonials every 4.5 seconds like in the original
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Handle Amazon button click
  const handleAmazonClick = async () => {
    const destination = "https://www.amazon.com/s?i=stripbooks&rh=p_27%3ADonald%2BC%2BCorrell%257CDonald%2BCorrell%2BMD%2BFACEP%2Cp_n_condition-type%3A1294423011%2Cp_6%3AATVPDKIKX0DER&s=relevancerank&Adv-Srch-Books-Submit.x=18&Adv-Srch-Books-Submit.y=5&unfiltered=1&ref=sr_adv_b";
    await trackGenericLink('amazon', destination);
    window.open(destination, '_blank', 'noopener,noreferrer');
  };

  // Handle Google Play button click
  const handleGooglePlayClick = async () => {
    const destination = "https://play.google.com/store/search?q=%22donald%20correll%22%20facep&c=books&hl=en_US";
    await trackGenericLink('google_play', destination);
    window.open(destination, '_blank', 'noopener,noreferrer');
  };

  // Handle Apple button click
  const handleAppleClick = async () => {
    const destination = "https://books.apple.com/us/author/donald-c-correll-m-d-facep/id587116964";
    await trackGenericLink('apple', destination);
    window.open(destination, '_blank', 'noopener,noreferrer');
  };

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          backgroundImage:
            'url(/images/horizon-bg-jpg.jpg?ver=2025-10)',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 300,
              mb: 3,
              textTransform: 'uppercase',
              textShadow: '0 2px 8px rgba(0,0,0,0.45)',
            }}
          >
            Welcome to Acute Care Horizons
          </Typography>
          <Typography
            variant="h5"
            component="p"
            sx={{
              fontSize: { xs: '1.1rem', md: '1.4rem' },
              fontWeight: 300,
              mb: 4,
              maxWidth: '800px',
              mx: 'auto',
              lineHeight: 1.6,
              textShadow: '0 2px 8px rgba(0,0,0,0.95)',
            }}
          >
            We strive to supply the best in acute care protocols, disease management, and practice guides
            for Nurse Practitioners and Physician Assistants. Concise and fast-reading resources in a 
            bulleted outline format for family practice, urgent care, and emergency medicine.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              component={NextLink}
              href="/books"
              passHref
              variant="contained"
              size="large"
              startIcon={<BookIcon />}
              sx={{
                minWidth: 0, 
                p: 0, 
                bgcolor: theme.palette.secondary.main,
                color: 'white',
                py: 2,
                px: 4,
                height: 55,
                fontSize: '1.1rem',
                '&:hover': {
                  bgcolor: theme.palette.secondary.dark,
                },
              }}
            >
              View All Books
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Featured Books */}
      <Container maxWidth="xl" sx={{ py: 8 }}>
        <Typography
          variant="h2"
          component="h2"
          sx={{
            textAlign: 'center',
            mb: 6,
            color: theme.palette.text.primary,
            fontWeight: 400,
          }}
        >
          Acute Care Horizons Featured Books
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: 4,
          }}
        >
          {books.map((book) => (
            <Card
              key={book.id}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
                },
              }}
            >
              <CardMedia
                component="img"
                sx={{
                  height: 300,
                  objectFit: 'contain',
                  bgcolor: '#fff',
                  p: 2,
                }}
                image={book.coverImage}
                alt={book.title}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Chip
                    label={book.edition}
                    color="secondary"
                    size="small"
                  />
                  {book.tags?.map((tag, index) => (
                    <Chip
                      key={index}
                      label={tag}
                      color="info"
                      size="small"
                      sx={{ ml: 1 }}
                    />
                  ))}
                  {book.kindleUnlimited && (
                    <Chip
                      label="Kindle Unlimited"
                      size="small"
                      sx={{ ml: 1, bgcolor: theme.palette.amazon.main, color: 'white' }}
                    />
                  )}
                <Typography variant="h6" component="h3" gutterBottom 
                  sx={{
                    fontWeight: 500,
                    minHeight: '5em',
                  }}>
                  {book.title}
                </Typography>
                <Typography variant="subtitle1" color="primary" gutterBottom 
                  sx={{
                    display: '-webkit-box',
                    WebkitLineClamp: 5,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    minHeight: '4em',
                  }}>
                  {book.subtitle}
                </Typography>
                <List dense sx={{ py: 0 }}>
                  {book.features.map((feature, index) => (
                    <ListItem key={index} sx={{ py: 0, px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <LaunchIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText
                        primary={feature}
                        primaryTypographyProps={{ variant: 'body2' }}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                  variant="contained"
                  color="secondary"
                  href={`/books?book=${book.id}`}
                  fullWidth
                  sx={{ py: 1.5 }}
                >
                  View Details
                </Button>
              </CardActions>
              <CardActions sx={{ p: 2, pt: 0, mt: 'auto', gap: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'stretch' }}>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'auto', justifyContent: 'center', padding: 3, paddingTop: 0}}>
                  {book.googlePlayUrl && (
                    <Button
                      color="inherit"
                      href={`/link?bookId=${book.id}&linkType=google`}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="large"
                      sx={{ minWidth: 0, p: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: 'transparent'}}
                    >
                    <img src="/images/google-play-badge.png" alt="Get it on Google Play" style={{ height: 48, maxWidth: '100%', width: 'auto', display: 'block' }} />
                    </Button>
                  )}
                  {book.amazonUrl && (
                    <Button
                      color="secondary"
                      href={`/link?bookId=${book.id}&linkType=amazon`}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="large"
                      sx={{ minWidth: 0, p: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: 'transparent'}}
                    >
                      <img src="/images/available_at_amazon.png?ver=2025-10" alt="Available at Amazon" style={{ height: 48, maxWidth: '100%', width: 'auto', display: 'block'}} />
                    </Button>
                  )}
                  {book.payHipUrl && (
                    <Button
                      color="inherit"
                      href={`/link?bookId=${book.id}&linkType=payhip`}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="large"
                      sx={{ minWidth: 0, p: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: 'transparent'}}
                    >
                    <img src="/images/payhip-pdf.png?ver=2026-11" alt="Get the PDF" style={{ height: 48, maxWidth: '100%', width: 'auto', display: 'block', backgroundColor: '#ccc', borderRadius: 8  }} />
                    </Button>
                  )}
                </div>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'auto', justifyContent: 'center', padding: 3, paddingTop: 0}}>
                  {book.appleUrl && (
                    <Button
                      color="inherit"
                      href={`/link?bookId=${book.id}&linkType=apple`}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="large"
                      sx={{ minWidth: 0, p: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: 'transparent'}}
                    >
                    <img src="/images/apple-badge.png" alt="Get it on Apple Books" style={{ height: 48, maxWidth: '100%', width: 'auto', display: 'block' }} />
                    </Button>
                  )}
                </div>
              </CardActions>
            </Card>
          ))}
        </Box>
      </Container>

      {/* Testimonials Section */}
      <Box sx={{ bgcolor: '#f8f9fa', py: 8 }}>
        <Container maxWidth="md">
          <Typography
            variant="h3"
            component="h2"
            sx={{
              textAlign: 'center',
              mb: 6,
              color: theme.palette.text.primary,
              fontWeight: 400,
            }}
          >
            What Our Customers Are Saying
          </Typography>

          <Box sx={{ minHeight: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Fade in={true} timeout={1000} key={currentTestimonial}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  textAlign: 'center',
                  bgcolor: 'transparent',
                  maxWidth: '700px',
                }}
              >
                <Typography
                  variant="h6"
                  component="blockquote"
                  sx={{
                    fontStyle: 'italic',
                    color: theme.palette.text.primary,
                    lineHeight: 1.6,
                    fontSize: '1.2rem',
                    position: 'relative',
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      fontSize: '3rem',
                      color: theme.palette.primary.main,
                      position: 'absolute',
                      left: -20,
                      top: -10,
                      lineHeight: 1,
                    }}
                  >
                    "
                  </Box>
                  {testimonials[currentTestimonial]}
                  <Box
                    component="span"
                    sx={{
                      fontSize: '3rem',
                      color: theme.palette.primary.main,
                      position: 'absolute',
                      right: -20,
                      bottom: -20,
                      lineHeight: 1,
                    }}
                  >
                    "
                  </Box>
                </Typography>
              </Paper>
            </Fade>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            {testimonials.map((_, index) => (
              <Box
                key={index}
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  bgcolor: index === currentTestimonial ? theme.palette.primary.main : '#ddd',
                  mx: 0.5,
                  cursor: 'pointer',
                  transition: 'background-color 0.3s',
                }}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home; 