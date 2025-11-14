import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography, Link } from '@mui/material';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('refreshToken', res.data.refreshToken);
      nav('/profile');
    } catch (e) {
      setErr(e.response?.data?.message || 'Login failed');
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
        background: 'linear-gradient(to bottom right, #bfdbfe, #e9d5ff)',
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
          variant="h3"
          sx={{
            textAlign: 'center',
            fontWeight: 'bold',
            color: '#7c3aed',
            mb: 4,
          }}
        >
          Login
        </Typography>

        <Box
          component="form"
          onSubmit={submit}
          sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
        >
          {/* Email */}
          <Box>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 500,
                mb: 1,
                color: 'gray.700',
              }}
            >
              Email
            </Typography>
            <TextField
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  '& fieldset': { borderColor: '#d1d5db' },
                  '&:hover fieldset': { borderColor: '#7c3aed' },
                  '&.Mui-focused fieldset': {
                    borderColor: '#7c3aed',
                    boxShadow: '0 0 0 2px rgba(124, 58, 237, 0.3)',
                  },
                },
              }}
            />
          </Box>

          {/* Password */}
          <Box>
            <Typography
              sx={{
                fontSize: '0.875rem',
                fontWeight: 500,
                mb: 1,
                color: 'gray.700',
              }}
            >
              Password
            </Typography>
            <TextField
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  '& fieldset': { borderColor: '#d1d5db' },
                  '&:hover fieldset': { borderColor: '#7c3aed' },
                  '&.Mui-focused fieldset': {
                    borderColor: '#7c3aed',
                    boxShadow: '0 0 0 2px rgba(124, 58, 237, 0.3)',
                  },
                },
              }}
            />
          </Box>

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
              bgcolor: '#7c3aed',
              '&:hover': { bgcolor: '#6b21a8', transform: 'translateY(-2px)' },
              fontWeight: 'bold',
              borderRadius: 3,
              boxShadow: 3,
              transition: 'all 0.3s ease',
            }}
          >
            Login
          </Button>

          {/* Register link */}
          <Typography
            sx={{
              textAlign: 'center',
              fontSize: '0.875rem',
              color: 'gray.500',
            }}
          >
            Don’t have an account?{' '}
            <Link
              href="/register"
              sx={{
                color: '#7c3aed',
                fontWeight: 500,
                textDecoration: 'underline',
                '&:hover': { opacity: 0.8 },
              }}
            >
              Register
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
