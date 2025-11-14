import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography } from '@mui/material';

export default function Register() {
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      await api.post('/auth/register', { user_name: userName, email, password });
      nav('/');
    } catch (e) {
      setErr(e.response?.data?.message || 'Register failed');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        background: 'linear-gradient(to bottom right, #d1fae5, #bbf7d0)',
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
          sx={{ textAlign: 'center', fontWeight: 'bold', color: '#16a34a', mb: 4 }}
        >
          Register
        </Typography>

        <Box
          component="form"
          onSubmit={submit}
          sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
        >
          {/* User Name */}
          <TextField
            label="User Name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                '& fieldset': { borderColor: '#d1d5db' },
                '&:hover fieldset': { borderColor: '#16a34a' },
                '&.Mui-focused fieldset': {
                  borderColor: '#16a34a',
                  boxShadow: '0 0 0 2px rgba(22, 163, 74, 0.3)',
                },
              },
            }}
          />

          {/* Email */}
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                '& fieldset': { borderColor: '#d1d5db' },
                '&:hover fieldset': { borderColor: '#16a34a' },
                '&.Mui-focused fieldset': {
                  borderColor: '#16a34a',
                  boxShadow: '0 0 0 2px rgba(22, 163, 74, 0.3)',
                },
              },
            }}
          />

          {/* Password */}
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
                '& fieldset': { borderColor: '#d1d5db' },
                '&:hover fieldset': { borderColor: '#16a34a' },
                '&.Mui-focused fieldset': {
                  borderColor: '#16a34a',
                  boxShadow: '0 0 0 2px rgba(22, 163, 74, 0.3)',
                },
              },
            }}
          />

          {/* Error */}
          {err && (
            <Box
              sx={{
                color: '#dc2626',
                bgcolor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: 2,
                p: 1,
                fontSize: '0.875rem',
              }}
            >
              {err}
            </Box>
          )}

          {/* Submit button */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              py: 1.5,
              bgcolor: '#16a34a',
              '&:hover': { bgcolor: '#15803d', transform: 'translateY(-2px)' },
              fontWeight: 'bold',
              borderRadius: 3,
              boxShadow: 3,
              transition: 'all 0.3s ease',
            }}
          >
            Register
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
