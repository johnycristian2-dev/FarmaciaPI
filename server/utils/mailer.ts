import nodemailer from 'nodemailer'

interface MailParams {
  to: string
  subject: string
  text: string
  html?: string
}

const getTransport = () => {
  const config = useRuntimeConfig()

  if (!config.smtpHost || !config.smtpPort || !config.smtpFrom) {
    return null
  }

  return nodemailer.createTransport({
    host: config.smtpHost,
    port: Number(config.smtpPort),
    secure: Number(config.smtpPort) === 465,
    auth:
      config.smtpUser && config.smtpPass
        ? {
            user: config.smtpUser,
            pass: config.smtpPass,
          }
        : undefined,
  })
}

const enviarViaResend = async ({ to, subject, text, html }: MailParams) => {
  const config = useRuntimeConfig()

  if (!config.resendApiKey || !config.resendFrom) {
    return false
  }

  await $fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: {
      from: config.resendFrom,
      to: [to],
      subject,
      text,
      html: html || text,
    },
  })

  return true
}

export const enviarEmail = async ({ to, subject, text, html }: MailParams) => {
  const enviadoResend = await enviarViaResend({ to, subject, text, html })
  if (enviadoResend) {
    return
  }

  const transport = getTransport()
  const config = useRuntimeConfig()

  if (!transport) {
    console.warn('Email nao enviado: SMTP nao configurado.')
    return
  }

  await transport.sendMail({
    from: config.smtpFrom,
    to,
    subject,
    text,
    html: html || text,
  })
}
