# Diseño de Klik

El catálogo prioriza las imágenes, el precio y la acción principal de cada producto. El panel usa la misma escala tipográfica y reserva más espacio para listas y formularios.

## Estilos compartidos

- Define los valores comunes en [variables Sass](styles/_variables.scss). [Los estilos globales](styles/globals.scss) exponen propiedades CSS para los componentes que también las usan en JSX.
- Usa Inter para títulos y texto. El fondo cálido es `#f9f4ef`, las tarjetas son blancas y el texto principal usa `#232323`. El naranja `#d97742` identifica acciones y selecciones.
- Las tarjetas usan un radio de 12 px, los controles de 8 px y las etiquetas de 6 px. Mantén visible el foco del teclado y acompaña los estados de error con texto.
- Los [mixins](styles/_mixins.scss) distinguen móvil, tableta desde 768 px y escritorio desde 1024 px. Comprueba el carrito, los selectores de variantes y los formularios con el teclado móvil abierto.

## Recursos

El componente [Logo](components/ui/Logo.tsx) dibuja el símbolo y la palabra Klik. Las vistas previas sociales usan la misma composición que `public/og-image.png`. Cuando un artículo no tiene foto, se muestra `public/product-placeholder.svg`. Los nombres de las billeteras aparecen junto a iconos genéricos.

Consulta [los avisos de terceros](THIRD_PARTY_NOTICES.md) para conocer el origen de las fuentes y los iconos.
