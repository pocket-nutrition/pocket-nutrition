import React, { useState, useEffect } from 'react';

export default function SupportEmail() {
  const [email, setEmail] = useState(null);

  useEffect(() => {
    setEmail(['support', 'pocketnutrition.org'].join('@'));
  }, []);

  if (!email) {
    return <span>support [at] pocketnutrition [dot] org</span>;
  }

  return <a href={`mailto:${email}`}>{email}</a>;
}