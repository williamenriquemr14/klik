export function activationLink(message: string) {
  const phone = process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP?.replace(/\D/g, "");
  const body = encodeURIComponent(message);
  return phone
    ? `https://wa.me/${phone}?text=${body}`
    : `mailto:soporte@klik.sale?subject=Activación&body=${body}`;
}
