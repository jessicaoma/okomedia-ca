/**
 * EmailJS configuration
 * ─────────────────────────────────────────────────────────────
 * HOW TO SET UP (free tier = 200 emails/month):
 *
 * 1. Create a free account at https://www.emailjs.com
 *
 * 2. Add an Email Service (Gmail, Outlook, custom SMTP):
 *    Dashboard → Email Services → Add New Service
 *    Copy the Service ID → paste in SERVICE_ID below
 *
 * 3. Create an Email Template:
 *    Dashboard → Email Templates → Create New Template
 *
 *    Use these template variables:
 *    ─────────────────────────────────
 *    New brief from {{from_name}}
 *
 *    Name:     {{from_name}}
 *    Email:    {{reply_to}}
 *    Company:  {{company}}
 *    Service:  {{service}}
 *    Budget:   {{budget}}
 *    Language: {{language}}
 *
 *    Message:
 *    {{message}}
 *    ─────────────────────────────────
 *    Set "To Email"  → your@email.com
 *    Set "Reply To"  → {{reply_to}}
 *    Copy Template ID → paste in TEMPLATE_ID below
 *
 * 4. Get your Public Key:
 *    Dashboard → Account → General → Public Key
 *    Paste in PUBLIC_KEY below
 *
 * 5. (Recommended) Use .env instead of hardcoding:
 *    Create a .env file in the project root:
 *
 *    VITE_EMAILJS_SERVICE_ID=service_abc123
 *    VITE_EMAILJS_TEMPLATE_ID=template_xyz789
 *    VITE_EMAILJS_PUBLIC_KEY=abcDEFghiJKL_mno
 *
 *    Then replace the values below with:
 *    import.meta.env.VITE_EMAILJS_SERVICE_ID  (etc.)
 */

export const EMAILJS_CONFIG = {
  SERVICE_ID:  'service_7mfksbd',
  TEMPLATE_ID: 'template_g0wfa6r',
  PUBLIC_KEY:  'pm_R63ikhouiOUkzh',
}

/**
 * Builds the params object that maps to your EmailJS template variables.
 */
export function buildTemplateParams(form) {
  return {
    from_name: `${form.firstName} ${form.lastName}`.trim(),
    reply_to:  form.email,
    company:   form.company || '—',
    service:   form.service,
    budget:    form.budget,
    language:  form.language,
    message:   form.message,
  }
}
