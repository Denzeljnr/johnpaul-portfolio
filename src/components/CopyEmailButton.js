"use client";
import { useState } from "react";

export default function CopyEmailButton({ email, className }) {
  const [status, setStatus] = useState("Copy email address");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied");
    } catch {
      setStatus("Copy failed, select the address below");
    }
    setTimeout(() => setStatus("Copy email address"), 2500);
  };

  return (
    <button type="button" onClick={handleCopy} className={className}>
      <span aria-live="polite">{status}</span>
    </button>
  );
}
