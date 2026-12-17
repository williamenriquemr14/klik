# Klik — E-commerce & Catálogo Digital para Vender por WhatsApp

> Plataforma de comercio electrónico diseñada para que tiendas, marcas y emprendedores en el Perú vendan directamente por WhatsApp con 0% de comisiones por venta.

---

## Características Principales

- **Catálogo Online Moderno & Rápido**: Navegación fluida para compradores desde Instagram, TikTok y enlaces directos.
- **Showcase con Carrusel Interactivo**: Soporte multi-imagen para productos con galerías interactivas.
- **Checkout sin Fricción con DNI**: Registro obligatorio de DNI de 8 dígitos para control de entregas y facturación.
- **Cierre en WhatsApp en 1 Clic**: Envío automatizado de la orden estructurada con productos, cantidades, variantes, DNI y dirección.
- **Configuración manual**: completa los datos de la tienda y sus redes sociales. Crea productos y selecciona imágenes propias o autorizadas desde tu dispositivo.
- **Panel de Control Operativo (Dashboard)**:
  - Gestión de pedidos con actualización de estados en tiempo real (_Nuevo, Contactado, Confirmado, Entregado, Cancelado_).
  - Generador de respuestas predeterminadas para WhatsApp por cada estado de pedido.
  - Directorio y CRM de clientes con historial de compras, DNI y monto acumulado.
  - Automatizaciones y recordatorios de seguimiento a clientes.
  - Estadísticas y embudo de conversión en tiempo real.
- **Onboarding Guiado en 4 Pasos**: Configuración de tienda y catálogo en menos de 3 minutos.
- **Diseño de Klik**: catálogo adaptable con tipografía Inter y logotipo propio.
- **Páginas legales en borrador**: requieren revisión legal en Perú antes de publicarse. El formulario de reclamaciones solo genera una vista local.

---

## Tecnologías Utilizadas

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Vanilla CSS & SCSS Modules con metodología BEM
- **Tipografía**: [Inter](https://github.com/rsms/inter)
- **Base de datos y archivos**: [Supabase](https://supabase.com/)
- **Iconografía**: [Lucide React](https://lucide.dev/)
- **SEO & Metadatos**: JSON-LD Structured Data (Schema.org), OpenGraph y Sitemap dinámico

---

## Uso local y límites de la demostración

El registro y el inicio de sesión guardan una sesión local de prueba. No verifican contraseñas en un servidor. Usa datos ficticios y un proyecto de prueba aislado. Antes de producción implementa autenticación y controles de acceso, revisa la privacidad de los archivos y conecta el libro de reclamaciones a un sistema que registre y atienda solicitudes.

Configura `NEXT_PUBLIC_SUPPORT_WHATSAPP` con el número público del negocio y su código de país si deseas recibir solicitudes de activación por WhatsApp. Si queda vacío, se abre un correo a soporte. Verifica los canales de contacto antes de publicar.

## Instalación y Configuración Local

### 1. Clonar el repositorio

```bash
git clone https://github.com/kubostudio/klik.git
cd klik
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env.local` basado en `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=tu_supabase_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Ejecutar el servidor de desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### 5. Compilar para producción

```bash
npm run build
npm run start
```

---

## Ownership

Klik is an independent personal project developed
and maintained by William Medina Rivera, founder
of KUBO Studio.

## License

This project is licensed under the MIT License.
See the [LICENSE](./LICENSE) file for details.

Copyright (c) 2026 William Medina Rivera.
