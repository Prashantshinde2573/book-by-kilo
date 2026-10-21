import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppContext } from "../context/AppContext";
import { registerSchema, RegisterFormData } from "../features/auth/auth-service";

export default function RegisterPage() {
  const { login } = useAppContext();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema) as any,
    defaultValues: { name: "", email: "", password: "" },
  });

  useEffect(() => {
    document.title = "Create Account | Books By Kilo";
  }, []);

  const onSubmit = (data: RegisterFormData) => {
    login({ name: data.name.trim() || "Book Reader", email: data.email.trim() });
    navigate("/");
  };

  return (
    <div className="static-page">
      <div className="page-header-banner">
        <span className="catalog-kicker">JOIN US</span>
        <h1 className="catalog-title">Create Account</h1>
      </div>
      <div className="static-page-content">
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="auth-field">
            <label htmlFor="reg-name">Full Name</label>
            <input
              id="reg-name"
              type="text"
              placeholder="Your name"
              {...register("name")}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <span className="error-text">{errors.name.message}</span>}
          </div>
          <div className="auth-field">
            <label htmlFor="reg-email">Email</label>
            <input
              id="reg-email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <span className="error-text">{errors.email.message}</span>}
          </div>
          <div className="auth-field">
            <label htmlFor="reg-password">Password</label>
            <input
              id="reg-password"
              type="password"
              placeholder="Choose a password"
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
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </button>
          <p style={{ textAlign: "center", marginTop: "16px", fontSize: "14px", color: "#6b7280" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "var(--soft-red)", fontWeight: 700 }}>
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
