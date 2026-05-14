import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendOrderEmail({
  to,
  supplierName,
  kitchenName,
  deliveryDate,
  items,
}: {
  to: string
  supplierName: string
  kitchenName: string
  deliveryDate: string
  items: { name: string; quantity: number; unit: string }[]
}) {
  const itemList = items.map((i) => `- ${i.name}: ${i.quantity} ${i.unit}`).join('\n')

  const deliveryFormatted = new Date(deliveryDate).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  const subject = `Kitchen Order - ${new Date(deliveryDate).toLocaleDateString('en-GB', { weekday: 'long' })} Delivery`

  const text = `Hello ${supplierName},

Please prepare the following order:

${itemList}

Delivery date:
${deliveryFormatted}

Thank you.
${kitchenName}`

  return resend.emails.send({
    from: process.env.EMAIL_FROM ?? 'orders@yourdomain.com',
    to,
    subject,
    text,
  })
}
