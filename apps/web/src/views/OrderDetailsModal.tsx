"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import OrderDetailsPage from "./OrderDetailsPage";
import styles from "./OrderDetailsModal.module.css";

export default function OrderDetailsModal({ orderId, onClose }: { orderId: string; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!mounted || !dialogRef.current) return;
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [mounted]);
  if (!mounted) return null;
  return createPortal(
    <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="order-modal-title" onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose(); } }}>
      <div className={styles.shell}>
        <header className={styles.header}><div><span>YOUR ORDER</span><h2 id="order-modal-title">Order Details</h2></div><Button ref={closeRef} className={styles.close} aria-label="Close order details" onClick={onClose}><FiX /></Button></header>
        <div className={styles.content}><OrderDetailsPage orderId={orderId} onClose={onClose} /></div>
      </div>
    </dialog>, document.body,
  );
}
