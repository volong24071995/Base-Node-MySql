import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { Box, Stack } from '@mui/material'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'

function App(){
  return (
    <BrowserRouter>
      <Box sx={{ bgcolor: "#f5f5f5", minHeight: "100vh", p: 4 }}>

        {/* NAV BAR */}
        <Box
          sx={{
            mb: 5,
            bgcolor: "#fff",
            p: 2,
            px: 4,
            borderRadius: 3,
            boxShadow: 3,
          }}
        >
          <Stack direction="row" spacing={4} alignItems="center">
            
            <NavLink
              to="/"
              style={({ isActive }) => ({
                padding: "8px 16px",
                borderRadius: 10,
                textDecoration: "none",
                fontWeight: 500,
                color: isActive ? "#fff" : "#555",
                background: isActive ? "#1976d2" : "transparent",
                transition: "0.25s",
              })}
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              style={({ isActive }) => ({
                padding: "8px 16px",
                borderRadius: 10,
                textDecoration: "none",
                fontWeight: 500,
                color: isActive ? "#fff" : "#555",
                background: isActive ? "#1976d2" : "transparent",
                transition: "0.25s",
              })}
            >
              Register
            </NavLink>

            <NavLink
              to="/profile"
              style={({ isActive }) => ({
                padding: "8px 16px",
                borderRadius: 10,
                textDecoration: "none",
                fontWeight: 500,
                color: isActive ? "#fff" : "#555",
                background: isActive ? "#1976d2" : "transparent",
                transition: "0.25s",
              })}
            >
              Profile
            </NavLink>

          </Stack>
        </Box>

        {/* ROUTES */}
        <Box sx={{ maxWidth: 480, mx: "auto" }}>
          <Routes>
            <Route path="/" element={<Login/>} />
            <Route path="/register" element={<Register/>} />
            <Route path="/profile" element={<Profile/>} />
          </Routes>
        </Box>

      </Box>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
