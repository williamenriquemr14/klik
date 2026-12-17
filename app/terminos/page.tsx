import Link from "next/link";
import { Metadata } from "next";
import styles from "@/styles/modules/legal.module.scss";
import { ArrowLeft, ShieldCheck, FileText, Cookie, BookOpen } from "lucide-react";
import Logo from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Términos y Condiciones de Uso | Klik",
  description: "Borrador. Cómo se usa Klik para configurar una tienda y coordinar pedidos.",
};

export default function TerminosPage() {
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
          <Link
            href="/terminos"
            className={`${styles.legalTab} ${styles["legalTab--active"]}`}
          >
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
          <Link href="/cookies" className={styles.legalTab}>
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
            <span className="badge badge--soft">Uso de Klik</span>
            <h1>Términos y Condiciones de Uso</h1>
            <p>Borrador para Perú. Requiere revisión legal antes de su publicación en producción.</p>
          </header>

          <div className={styles.legalContent}>
            <div className={styles.callout}>
              <p>Klik permite publicar un catálogo y recibir pedidos. Antes de pagar, comprueba qué tienda vende el producto y cómo puedes comunicarte con ella.</p>
            </div>

            <h2>1. Configuración de la tienda</h2>
            <p>Al crear tu catálogo, indica el nombre comercial, un medio de contacto que controles y los datos que quieras mostrar. Revisa la vista pública después de cambiar precios, fotos o variantes.</p>

            <h2>2. Acceso de prueba</h2>
            <p>Esta versión recuerda el acceso en el navegador. No valida la contraseña en un servidor. Usa una contraseña ficticia y evita introducir datos personales reales.</p>

            <h2>3. Contenido que puedes publicar</h2>
            <p>Utiliza imágenes, textos y marcas propios o autorizados para ese uso. Comprueba que puedes mostrarlos al público y elimina los que dejes de estar autorizado a usar. No publiques datos de clientes en el catálogo.</p>

            <h2>4. Cómo se hace un pedido</h2>
            <p>Elige los artículos y revisa las cantidades, las variantes y el total en soles. Al continuar, la tienda puede recibir tu pedido aunque después cierres WhatsApp sin enviar el mensaje. Confirma con ella la disponibilidad, el costo del envío y la fecha de entrega.</p>

            <h2>5. Pago y entrega</h2>
            <p>Cada tienda indica sus opciones de pago. Verifica el titular de la cuenta o billetera antes de transferir. Adjuntar una imagen de la operación no confirma el abono. La tienda debe revisarlo y coordinar la entrega contigo.</p>

            <h2>6. Activación del catálogo</h2>
            <p>Consulta el precio y el período del plan ofrecido antes de solicitar la activación. Algunas funciones del panel y la publicación de la tienda dependen del estado de la suscripción.</p>

            <h2>7. Si algo sale mal</h2>
            <p>Para consultar un pedido, solicitar un cambio o informar de un cobro, contacta a la tienda con la referencia de tu compra. Para problemas del panel, escribe a <a href="mailto:soporte@klik.sale">soporte@klik.sale</a>. Estas indicaciones no limitan tus derechos como consumidor en el Perú.</p>

            <h2>8. Licencia del software</h2>
            <p>William Enrique Medina Rivera distribuye el código original de Klik bajo la licencia MIT. Si redistribuyes el software o una parte sustancial, conserva el aviso de copyright y el texto de permiso. Los componentes externos mantienen sus licencias. La licencia del código no concede derechos sobre las marcas ni los contenidos de cada tienda.</p>

            <h2>9. Datos del pedido</h2>
            <p>Consulta la <Link href="/privacidad">política de privacidad</Link> y el aviso sobre <Link href="/cookies">almacenamiento del navegador</Link> antes de usar los formularios.</p>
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
            <Link href="/register">Registrarse</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
