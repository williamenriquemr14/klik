import Link from "next/link";
import { Metadata } from "next";
import styles from "@/styles/modules/legal.module.scss";
import { ArrowLeft, ShieldCheck, FileText, Cookie, BookOpen } from "lucide-react";
import Logo from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Política de Cookies | Klik",
  description: "Borrador. Preferencias, sesión local, carrito y estadísticas de Klik.",
};

export default function CookiesPage() {
  return (
    <div className={styles.legalPage}>
      {/* HEADER */}
      <header className={styles.legalHeader}>
        <div className={styles.legalHeader__inner}>
          <Link
            href="/"
            className={styles.legalHeader__logo}
            style={{
              display: "inline-flex",
              alignItems: "center",
              borderRadius: "10px",
              padding: "6px 14px",
              textDecoration: "none",
            }}
          >
            <Logo size={28} color="#d97742" />
          </Link>
          <div className={styles.legalHeader__actions}>
            <Link href="/" className="btn btn--secondary btn--sm">
              <ArrowLeft size={14} /> Volver al inicio
            </Link>
            <Link href="/register" className="btn btn--primary btn--sm">
              Crear tienda
            </Link>
          </div>
        </div>
      </header>

      {/* CONTAINER */}
      <main className={styles.legalContainer}>
        {/* TABS DE NAVEGACIÓN */}
        <div className={styles.legalTabs}>
          <Link href="/terminos" className={styles.legalTab}>
            <FileText
              size={14}
              style={{
                display: "inline",
                marginRight: "4px",
                verticalAlign: "-2px",
              }}
            />
            Términos y Condiciones
          </Link>
          <Link href="/privacidad" className={styles.legalTab}>
            <ShieldCheck
              size={14}
              style={{
                display: "inline",
                marginRight: "4px",
                verticalAlign: "-2px",
              }}
            />
            Política de Privacidad
          </Link>
          <Link
            href="/cookies"
            className={`${styles.legalTab} ${styles["legalTab--active"]}`}
          >
            <Cookie
              size={14}
              style={{
                display: "inline",
                marginRight: "4px",
                verticalAlign: "-2px",
              }}
            />
            Política de Cookies
          </Link>
          {/* <Link href="/reclamaciones" className={styles.legalTab}>
            <BookOpen
              size={14}
              style={{
                display: "inline",
                marginRight: "4px",
                verticalAlign: "-2px",
              }}
            />
            Libro de Reclamaciones
          </Link> */}
        </div>

        <article className={styles.legalCard}>
          <header>
            <span className="badge badge--soft">Transparencia & Privacidad</span>
            <h1>Política de Cookies</h1>
            <p>Borrador para Perú. Requiere revisión legal antes de su publicación en producción.</p>
          </header>

          <div className={styles.legalContent}>
            <div className={styles.callout}>
              <p>Klik guarda información en el navegador para recuperar tu carrito y recordar tu sesión de prueba. En un equipo compartido, borra los datos del sitio al terminar.</p>
            </div>

            <h2>1. Qué guarda el navegador</h2>
            <p>Una cookie puede acompañar las solicitudes a un sitio. El almacenamiento local conserva datos que la aplicación lee desde el propio navegador. Klik usa este último para varias funciones y también puede guardar archivos en caché para abrirlos de nuevo.</p>

            <h2>2. Datos que puedes encontrar</h2>
            <ul>
              <li><strong>Sesión.</strong> <code>klik_seller_session</code> recuerda datos del vendedor y del plan.</li>
              <li><strong>Carrito.</strong> Las entradas que empiezan por <code>klik_cart_</code> separan las compras de cada tienda.</li>
              <li><strong>Preferencias.</strong> El panel recuerda la tienda seleccionada y el orden del catálogo. El aviso guarda tu elección y la fecha en <code>klik_cookie_consent</code> y <code>klik_cookie_consent_date</code>.</li>
              <li><strong>Estadísticas.</strong> <code>klik_sid</code> identifica el navegador. <code>klik_analytics_events</code> conserva hasta 500 eventos recientes.</li>
            </ul>

            <h2>3. Alcance de tu elección</h2>
            <p>El aviso permite guardar una preferencia. En la versión actual, elegir solo lo esencial no impide el registro de eventos internos ni su envío al servicio de estadísticas de Klik. Antes de publicar, debe revisarse el funcionamiento de estos controles.</p>

            <h2>4. Enlaces a otros servicios</h2>
            <p>Si sales del catálogo para contactar por WhatsApp o visitar una red social, ese servicio puede guardar sus propios datos en tu dispositivo.</p>

            <h2>5. Cómo borrar los datos</h2>
            <p>Los datos locales pueden seguir disponibles al cerrar la pestaña. Desde la configuración del navegador puedes eliminar el almacenamiento y la caché del sitio. Perderás los carritos y preferencias locales. Consulta la guía de tu navegador.</p>
            <ul>
              <li>
                <a
                  href="https://support.google.com/chrome/answer/95647"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Chrome (Computadora y Android)
                </a>
              </li>
              <li>
                <a
                  href="https://support.apple.com/es-es/HT201265"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Safari (macOS e iOS / iPhone)
                </a>
              </li>
              <li>
                <a
                  href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Mozilla Firefox
                </a>
              </li>
              <li>
                <a
                  href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Microsoft Edge
                </a>
              </li>
            </ul>

            <h2>6. Consultas</h2>
            <p>Para más información, revisa la <Link href="/privacidad">política de privacidad</Link> o escribe a <a href="mailto:privacidad@klik.sale">privacidad@klik.sale</a>.</p>
          </div>
        </article>
      </main>

      {/* FOOTER */}
      <footer className={styles.legalFooter}>
        <div className={styles.legalFooter__inner}>
          <div className={styles.legalFooter__copy}>
            © 2026 William Enrique Medina Rivera · Klik · Código bajo licencia MIT
          </div>
          <div className={styles.legalFooter__links}>
            <Link href="/terminos">Términos y Condiciones</Link>
            <Link href="/privacidad">Política de Privacidad</Link>
            <Link href="/cookies">Política de Cookies</Link>
            {/* <Link href="/reclamaciones">Libro de Reclamaciones</Link> */}
            <Link href="/login">Iniciar sesión</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
