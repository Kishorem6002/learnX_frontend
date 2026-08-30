import { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';

export default function LoginForm({ onSubmit }) {
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <Input label="Email Address" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
      <Input label="Password" type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
      <Button type="submit" variant="primary">Log In</Button>
    </form>
  );
}
