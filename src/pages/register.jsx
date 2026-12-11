import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Container, Alert } from 'react-bootstrap';

function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.username.trim() || !form.email.trim() || !form.password.trim()) {
      setError('Nama lengkap, email, dan password wajib diisi');
      return;
    }

    // Simpan akun lokal di localStorage (untuk kebutuhan demo / mocking)
    const existingUsers = JSON.parse(localStorage.getItem('dummy_users') || '[]');
    const isDuplicate = existingUsers.some((u) => u.email === form.email);

    if (isDuplicate) {
      setError('Email sudah terdaftar');
      return;
    }

    const updatedUsers = [...existingUsers, form];
    localStorage.setItem('dummy_users', JSON.stringify(updatedUsers));

    alert('Registrasi berhasil! Silakan login.');
    navigate('/login');
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: '400px' }} className="p-4">
        <h4 className="text-center mb-3">Register</h4>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Control
              name="username"
              placeholder="Nama Lengkap"
              value={form.username}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />
          </Form.Group>

          <Button type="submit" className="w-100">Register</Button>
        </Form>
      </Card>
    </Container>
  );
}

export default Register;