"use client";

import React, { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';

const emailCharacterCodes = [
  99, 111, 110, 116, 97, 116, 111, 64, 103, 105, 114, 97, 115, 115, 111, 108,
  118, 105, 97, 103, 101, 110, 115, 46, 99, 111, 109,
];

export default function ObfuscatedEmailLink() {
  const [emailAddress, setEmailAddress] = useState('');

  useEffect(() => {
    setEmailAddress(String.fromCharCode(...emailCharacterCodes));
  }, []);

  return (
    <a
      href={emailAddress ? `mailto:${emailAddress}` : undefined}
      aria-label="Solicitar contato por e-mail"
      aria-disabled={!emailAddress}
      onClick={(event) => {
        if (!emailAddress) event.preventDefault();
      }}
      className="flex items-center gap-2 hover:text-white"
    >
      <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" />
      Solicitar contato por e-mail
    </a>
  );
}
