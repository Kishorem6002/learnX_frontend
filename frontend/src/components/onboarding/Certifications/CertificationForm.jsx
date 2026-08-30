import { useState } from 'react';
import Input from '../../common/Input';
import Button from '../../common/Button';

export default function CertificationForm({ onAdd }) {
  const [cert, setCert] = useState({ title: '', issuer: '', year: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cert.title) {
      onAdd?.(cert);
      setCert({ title: '', issuer: '', year: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="cert-form">
      <Input label="Certification Title" value={cert.title} onChange={(e) => setCert({ ...cert, title: e.target.value })} required />
      <Input label="Issuing Organization" value={cert.issuer} onChange={(e) => setCert({ ...cert, issuer: e.target.value })} />
      <Input label="Issue Year" type="number" value={cert.year} onChange={(e) => setCert({ ...cert, year: e.target.value })} />
      <Button type="submit" variant="secondary">Add Certification</Button>
    </form>
  );
}
