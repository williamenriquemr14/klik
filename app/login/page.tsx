"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "@/styles/modules/auth.module.scss";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/ui/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Por favor completa todos los campos.");
      return;
    }

    setLoading(true);

    try {
      localStorage.setItem(
        "klik_seller_session",
        JSON.stringify({
          email: email.trim(),
          plan: "pro",
          loggedInAt: new Date().toISOString(),
        }),
      );
      router.push("/dashboard");
    } catch {
      setError("Error al iniciar sesión. Intenta de nuevo.");
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    localStorage.setItem(
      "klik_seller_session",
      JSON.stringify({
        email: "user@example.com",
        plan: "pro",
      }),
    );
    router.push("/dashboard");
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <div className={styles.authHeader}>
          <Link
            href="/"
            className={styles.logo}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "8px 16px",
              marginBottom: "1rem",
            }}
          >
            <Logo size={44} color="#d97742" />
          </Link>
          <h1>Iniciar sesión</h1>
          <p>Bienvenido de vuelta a tu panel de ventas</p>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: "#FEF2F2",
              color: "#EF4444",
              padding: "0.65rem 0.85rem",
              borderRadius: "8px",
              fontSize: "0.8125rem",
              marginBottom: "1rem",
            }}
          >
            {error}
          </div>
        )}

        {/* <button
          type="button"
          onClick={handleGoogleLogin}
          className={styles.socialBtn}
          disabled={loading}
        >
          Continuar con Google
        </button>

        <div className={styles.divider}>
          <span>o con tu correo</span>
        </div> */}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              className="input"
              placeholder="tienda@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <label htmlFor="password">Contraseña</label>
              <button
                type="button"
                style={{
                  background: "none",
                  border: "none",
                  color: "#64748B",
                  fontSize: "0.75rem",
                  cursor: "pointer",
                }}
                onClick={() =>
                  alert(
                    "Te enviaremos un correo para restablecer tu contraseña.",
                  )
                }
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>
            <input
              id="password"
              type="password"
              className="input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn--primary btn--full btn--lg"
            disabled={loading}
          >
            {loading ? "Ingresando..." : "Iniciar sesión"}{" "}
            <ArrowRight size={16} />
          </button>
        </form>

        <div className={styles.authFooter}>
          ¿Aún no tienes tienda? <Link href="/register">Regístrate</Link>
        </div>
      </div>
    </div>
  );
}
