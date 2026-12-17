import Link from "next/link";
import { Metadata } from "next";
import styles from "@/styles/modules/legal.module.scss";
import { ArrowLeft, ShieldCheck, FileText, Cookie, BookOpen } from "lucide-react";
import Logo from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Política de Privacidad | Klik",
  description: "Borrador. Datos utilizados en el catálogo, el panel y los pedidos.",
};

export default function PrivacidadPage() {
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
          <Link
            href="/privacidad"
            className={`${styles.legalTab} ${styles["legalTab--active"]}`}
          >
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
            <span className="badge badge--soft">
              Privacidad & Datos Personales
            </span>
            <h1>Política de Privacidad</h1>
            <p>Borrador para Perú. Requiere revisión legal antes de su publicación en producción.</p>
          </header>

          <div className={styles.legalContent}>
            <div className={styles.callout}>
              <p>Esta versión es de prueba. Usa datos ficticios y evita subir documentos, comprobantes o códigos QR reales. Algunos archivos pueden quedar accesibles mediante un enlace público.</p>
            </div>

            <h2>1. Datos de la tienda</h2>
            <p>El registro guarda en el navegador el nombre, el correo, el plan y la fecha de aceptación. El ingreso usa una sesión local de demostración. La contraseña escrita en esos formularios no se coteja con una cuenta en el servidor.</p>
            <p>Al configurar una tienda, puedes aportar datos de contacto, ciudad, descripción, redes sociales, imágenes, productos y opciones de pago. Los compradores pueden ver los datos que aparecen en el catálogo y al pagar.</p>

            <h2>2. Información de compra</h2>
            <p>El formulario solicita nombre, DNI y teléfono. Según la entrega y el pago, también puede incluir dirección, referencias, artículos, cantidades, variantes y una imagen de la operación. La tienda usa estos datos para identificar el pedido, revisar el pago, gestionar clientes y coordinar entregas y seguimientos.</p>

            <h2>3. Dónde se guarda la información</h2>
            <p>Klik utiliza Supabase para datos de tiendas, productos, pedidos y archivos. Algunos ajustes y el carrito se guardan en el dispositivo. El servicio de carga puede crear un contenedor público y devolver una URL que cualquier persona con el enlace podría abrir.</p>
            <p>Al abrir WhatsApp, el enlace puede incluir datos del pedido y del comprador. Revisa el destinatario. WhatsApp y las redes que visites aplican sus propias políticas.</p>

            <h2>4. Actividad en el catálogo</h2>
            <p>Klik puede registrar la tienda, productos consultados, acciones, fecha e identificador del navegador para calcular estadísticas. El aviso de <Link href="/cookies">cookies</Link> explica qué conserva el dispositivo y qué efecto tienen tus opciones.</p>

            <h2>5. Reclamaciones</h2>
            <p>El formulario de prueba prepara un resumen en la página. No lo remite al proveedor ni registra un expediente. Si necesitas reclamar, utiliza el canal oficial de quien te vendió el producto o servicio.</p>

            <h2>6. Consulta y control de tus datos</h2>
            <p>Para solicitar acceso, rectificación, cancelación u oposición respecto de tus datos en el Perú, identifica al responsable del tratamiento. Para una compra, empieza por la tienda. Para el funcionamiento de Klik, puedes escribir a <a href="mailto:privacidad@klik.sale">privacidad@klik.sale</a>. Indica qué dato deseas revisar y evita adjuntar documentos sensibles al primer mensaje.</p>

            <h2>7. Información pendiente antes de publicar</h2>
            <p>Se debe confirmar quién administra cada banco de datos, los canales de atención, la base de cada tratamiento, los plazos de conservación, las medidas de acceso y las posibles transferencias internacionales. Borrar los datos del navegador no elimina los registros de la tienda.</p>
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
