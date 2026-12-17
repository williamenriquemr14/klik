"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "@/styles/modules/auth.module.scss";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/ui/Logo";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedPlan = searchParams?.get("plan") || "starter";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Por favor completa todos los campos.");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (!acceptedTerms) {
      setError(
        "Debes aceptar los Términos y Condiciones y la Política de Privacidad para crear tu cuenta.",
      );
      return;
    }

    setLoading(true);

    try {
      // Guardar información temporal del vendedor en sesión/storage
      localStorage.setItem(
        "klik_seller_session",
        JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          plan: selectedPlan,
          acceptedTerms: true,
          acceptedAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
        }),
      );

      // Redirigir de inmediato al Onboarding (no al dashboard vacío)
      router.push("/onboarding");
    } catch {
      setError("Ocurrió un error al registrar tu cuenta. Intenta de nuevo.");
      setLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    if (!acceptedTerms) {
      setError(
        "Debes aceptar los Términos y Condiciones y la Política de Privacidad para registrarte con Google.",
      );
      return;
    }

    setLoading(true);
    localStorage.setItem(
      "klik_seller_session",
      JSON.stringify({
        name: "Emprendedor Klik",
        email: "user@example.com",
        plan: selectedPlan,
        acceptedTerms: true,
        acceptedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      }),
    );
    router.push("/onboarding");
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
          <h1>Crea tu cuenta</h1>
          <p>Empieza a vender por WhatsApp en pocos minutos</p>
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
          onClick={handleGoogleSignup}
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
            <label htmlFor="name">Nombre completo</label>
            <input
              id="name"
              type="text"
              className="input"
              placeholder="Ej. Persona de prueba"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              className="input"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div style={{ marginTop: "2.5rem", marginBottom: "2.5rem" }}>
            <label
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.65rem",
                cursor: "pointer",
                fontSize: "0.8125rem",
                color: "var(--color-ink)",
                lineHeight: 1.45,
              }}
            >
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                required
                style={{
                  marginTop: "0.15rem",
                  cursor: "pointer",
                  accentColor: "var(--color-ink)",
                  width: "16px",
                  height: "16px",
                  flexShrink: 0,
                }}
              />
              <span>
                He leído y acepto los{" "}
                <Link
                  href="/terminos"
                  target="_blank"
                  style={{
                    textDecoration: "underline",
                    fontWeight: 600,
                    color: "var(--color-ink)",
                  }}
                >
                  Términos y Condiciones
                </Link>
                , la{" "}
                <Link
                  href="/privacidad"
                  target="_blank"
                  style={{
                    textDecoration: "underline",
                    fontWeight: 600,
                    color: "var(--color-ink)",
                  }}
                >
                  Política de Privacidad
                </Link>{" "}
                y la{" "}
                <Link
                  href="/cookies"
                  target="_blank"
                  style={{
                    textDecoration: "underline",
                    fontWeight: 600,
                    color: "var(--color-ink)",
                  }}
                >
                  Política de Cookies
                </Link>{" "}
                de Klik.
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="btn btn--primary btn--full btn--lg"
            disabled={loading}
          >
            {loading ? "Creando cuenta..." : "Continuar al onboarding"}{" "}
            <ArrowRight size={16} />
          </button>
        </form>

        <div className={styles.authFooter}>
          ¿Ya tienes cuenta? <Link href="/login">Iniciar sesión</Link>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={<div className={styles.authContainer}>Cargando...</div>}
    >
      <RegisterForm />
    </Suspense>
  );
}
