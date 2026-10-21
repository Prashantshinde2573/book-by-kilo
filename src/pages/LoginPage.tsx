import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppContext } from "../context/AppContext";
import { loginSchema, LoginFormData } from "../features/auth/auth-service";

export default function LoginPage() {
  const { login } = useAppContext();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema) as any,
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    document.title = "Sign In | Books By Kilo";
  }, []);

  const onSubmit = (data: LoginFormData) => {
    const name = data.email
      .split("@")[0]
      .replace(/[._]/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());
    login({ name: name || "Book Reader", email: data.email });
    navigate("/");
  };

  return (
    <div className="static-page">
      <div className="page-header-banner">
        <span className="catalog-kicker">ACCOUNT</span>
        <h1 className="catalog-title">Sign In</h1>
      </div>
      <div className="static-page-content">
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="auth-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <span className="error-text">{errors.email.message}</span>}
          </div>
          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Your password"
              {...register("password")}
              className={errors.password ? "input-error" : ""}
            />
            {errors.password && <span className="error-text">{errors.password.message}</span>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="cta"
            style={{ width: "100%", justifyContent: "center" }}
          >
            {isSubmitting ? "Signing In..." : "Sign In"}
          </button>
          <p style={{ textAlign: "center", marginTop: "16px", fontSize: "14px", color: "#6b7280" }}>
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "var(--soft-red)", fontWeight: 700 }}>
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
