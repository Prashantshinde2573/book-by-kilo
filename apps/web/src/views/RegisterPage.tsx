"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSchemaForm } from "@/lib/use-schema-form";
import { registerSchema } from "@bbk/shared";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "@/lib/navigation";
import { useAppContext } from "../context/AppContext";

export default function RegisterPage() {
  const { login } = useAppContext();
  const navigate = useNavigate();
  const { form, setForm, methods } = useSchemaForm(registerSchema, { name: "", email: "", password: "" });
  useEffect(() => { document.title = "Create Account | Books By Kilo"; }, []);
  const handleSubmit = () => {
    login({ name: form.name.trim() || "Book Reader", email: form.email.trim() });
    navigate("/");
  };

  return (
    <div className="static-page">
      <div className="page-header-banner">
        <span className="catalog-kicker">JOIN US</span>
        <h1 className="catalog-title">Create Account</h1>
      </div>
      <div className="static-page-content">
        <form className="auth-form" onSubmit={methods.handleSubmit(() => handleSubmit())}>
          <div className="auth-field">
            <Label htmlFor="reg-name">Full Name</Label>
            <Input id="reg-name" required type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          </div>
          <div className="auth-field">
            <Label htmlFor="reg-email">Email</Label>
            <Input id="reg-email" required type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          </div>
          <div className="auth-field">
            <Label htmlFor="reg-password">Password</Label>
            <Input id="reg-password" required type="password" placeholder="Choose a password" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />
          </div>
          <Button type="submit" className="cta" style={{ width: "100%", justifyContent: "center" }}>Create Account</Button>
          <p style={{ textAlign: "center", marginTop: "16px", fontSize: "14px", color: "var(--color-tone-6b7280)" }}>
            Already have an account? <Link to="/login" style={{ color: "var(--soft-red)", fontWeight: 700 }}>Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
