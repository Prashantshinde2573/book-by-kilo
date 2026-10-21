"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSchemaForm } from "@/lib/use-schema-form";
import { loginSchema } from "@bbk/shared";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "@/lib/navigation";
import { useAppContext } from "../context/AppContext";

export default function LoginPage() {
  const { login } = useAppContext();
  const navigate = useNavigate();
  const { form, setForm, methods } = useSchemaForm(loginSchema, { email: "", password: "" });
  useEffect(() => { document.title = "Sign In | Books By Kilo"; }, []);
  const handleSubmit = () => {
    const name = form.email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
    login({ name: name || "Book Reader", email: form.email });
    navigate("/");
  };

  return (
    <div className="static-page">
      <div className="page-header-banner">
        <span className="catalog-kicker">ACCOUNT</span>
        <h1 className="catalog-title">Sign In</h1>
      </div>
      <div className="static-page-content">
        <form className="auth-form" onSubmit={methods.handleSubmit(() => handleSubmit())}>
          <div className="auth-field">
            <Label htmlFor="login-email">Email</Label>
            <Input id="login-email" required type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          </div>
          <div className="auth-field">
            <Label htmlFor="login-password">Password</Label>
            <Input id="login-password" required type="password" placeholder="Your password" value={form.password} onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))} />
          </div>
          <Button type="submit" className="cta" style={{ width: "100%", justifyContent: "center" }}>Sign In</Button>
          <p style={{ textAlign: "center", marginTop: "16px", fontSize: "14px", color: "var(--color-tone-6b7280)" }}>
            Don't have an account? <Link to="/register" style={{ color: "var(--soft-red)", fontWeight: 700 }}>Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
