import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, CircularProgress } from '@mui/material';

export default function Profile() {
  const [user, setUser] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get('/auth/me');
        setUser(res.data.data);
      } catch (e) {
        // if unauthenticated, redirect to login
        nav('/');
      }
    }
    load();
  }, [nav]);

  const logout = async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    try {
      await api.post('/auth/logout', { refreshToken });
    } catch (e) {}
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    nav('/');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        background: 'linear-gradient(to bottom right, #fee2e2, #fecaca)',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 400,
          bgcolor: 'white',
          borderRadius: 5,
          boxShadow: 6,
          p: 5,
        }}
      >
        <Typography
          variant="h4"
          sx={{ textAlign: 'center', fontWeight: 'bold', color: '#b91c1c', mb: 4 }}
        >
          Profile
        </Typography>

        {user ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Typography>
              <strong>ID:</strong> {user.id}
            </Typography>
            <Typography>
              <strong>Name:</strong> {user.user_name}
            </Typography>
            <Typography>
              <strong>Email:</strong> {user.email}
            </Typography>

            <Button
              variant="contained"
              onClick={logout}
              sx={{
                mt: 3,
                py: 1.5,
                bgcolor: '#dc2626',
                '&:hover': { bgcolor: '#b91c1c', transform: 'translateY(-2px)' },
                fontWeight: 'bold',
                borderRadius: 3,
                boxShadow: 3,
                transition: 'all 0.3s ease',
              }}
            >
              Logout
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        )}
      </Box>
    </Box>
  );
}
