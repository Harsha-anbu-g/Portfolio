/* The first of these fields that holds nothing but spaces, or undefined. */
export const firstBlank = (form, names) => names.find((name) => form[name].trim() === "");

/* Turns the contact form into an email. Returns the readable parts and the mailto link. */
export function buildContactMail(to, form) {
  const [name, email, typedSubject, message] = [form.name, form.email, form.subject, form.message].map(
    (value) => value.trim()
  );
  const subject = typedSubject || `Portfolio contact from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  /* encodeURIComponent, not URLSearchParams: mail apps show "+" as a plus sign. */
  const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return { to, subject, body, href };
}

/* Hands the email to the visitor's own email app, in this tab, so no pop-up blocker
   gets in the way. The site has no server, so nothing is sent from here. */
export function openEmailApp(mail, location = window.location) {
  location.href = mail.href;
}

/* The whole email as plain text, for visitors whose browser has no email app. */
export function mailAsText({ to, subject, body }) {
  return `To: ${to}\nSubject: ${subject}\n\n${body}`;
}

/* A link that dials the number. */
export function phoneHref(phone) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

/* Copies text and says whether it worked. False when the browser refuses. */
export async function copyText(text, clipboard = globalThis.navigator?.clipboard) {
  if (!clipboard) return false;
  try {
    await clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
