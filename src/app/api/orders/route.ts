import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Configure your email transporter
// For production, use proper SMTP credentials
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
  },
});

function generateOrderEmail(order: {
  customerName: string;
  phone: string;
  address: string;
  notes: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  orderId: string;
  timestamp: string;
}) {
  const itemRows = order.items
    .map(
      (item) =>
        `<tr>
          <td style="padding: 12px; border-bottom: 1px solid #f0f0f0; font-size: 14px;">${item.name}</td>
          <td style="padding: 12px; border-bottom: 1px solid #f0f0f0; text-align: center; font-size: 14px;">${item.quantity}</td>
          <td style="padding: 12px; border-bottom: 1px solid #f0f0f0; text-align: right; font-size: 14px;">${item.price.toFixed(2)} Lei</td>
          <td style="padding: 12px; border-bottom: 1px solid #f0f0f0; text-align: right; font-weight: bold; font-size: 14px;">${(item.price * item.quantity).toFixed(2)} Lei</td>
        </tr>`
    )
    .join("");

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; background-color: #f5f5f5; font-family: Arial, sans-serif;">
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #c0392b, #e67e22); border-radius: 16px 16px 0 0; padding: 30px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 28px;">🍕 NostraPizza</h1>
          <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0;">Comandă Nouă!</p>
        </div>
        
        <!-- Body -->
        <div style="background: white; padding: 30px; border-radius: 0 0 16px 16px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <!-- Order ID -->
          <div style="background: #fdf6ec; border-radius: 12px; padding: 16px; margin-bottom: 24px; text-align: center;">
            <p style="margin: 0; color: #666; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Număr Comandă</p>
            <p style="margin: 4px 0 0; color: #1a1a2e; font-size: 20px; font-weight: bold;">${order.orderId}</p>
            <p style="margin: 4px 0 0; color: #999; font-size: 12px;">${order.timestamp}</p>
          </div>

          <!-- Customer Info -->
          <h2 style="color: #c0392b; font-size: 18px; margin: 0 0 16px; border-bottom: 2px solid #fdf6ec; padding-bottom: 8px;">📋 Date Client</h2>
          <table style="width: 100%; margin-bottom: 24px;">
            <tr>
              <td style="padding: 6px 0; color: #666; font-size: 14px; width: 120px;">Nume:</td>
              <td style="padding: 6px 0; font-weight: bold; font-size: 14px;">${order.customerName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #666; font-size: 14px;">Telefon:</td>
              <td style="padding: 6px 0; font-weight: bold; font-size: 14px;"><a href="tel:${order.phone}" style="color: #c0392b; text-decoration: none;">${order.phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #666; font-size: 14px;">Adresa:</td>
              <td style="padding: 6px 0; font-weight: bold; font-size: 14px;">${order.address}</td>
            </tr>
            ${order.notes ? `<tr>
              <td style="padding: 6px 0; color: #666; font-size: 14px;">Observații:</td>
              <td style="padding: 6px 0; font-style: italic; font-size: 14px;">${order.notes}</td>
            </tr>` : ""}
          </table>

          <!-- Order Items -->
          <h2 style="color: #c0392b; font-size: 18px; margin: 0 0 16px; border-bottom: 2px solid #fdf6ec; padding-bottom: 8px;">🛒 Produse Comandate</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <thead>
              <tr style="background: #fdf6ec;">
                <th style="padding: 12px; text-align: left; font-size: 12px; text-transform: uppercase; color: #666;">Produs</th>
                <th style="padding: 12px; text-align: center; font-size: 12px; text-transform: uppercase; color: #666;">Cant.</th>
                <th style="padding: 12px; text-align: right; font-size: 12px; text-transform: uppercase; color: #666;">Preț/buc</th>
                <th style="padding: 12px; text-align: right; font-size: 12px; text-transform: uppercase; color: #666;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemRows}
            </tbody>
          </table>

          <!-- Total -->
          <div style="background: linear-gradient(135deg, #c0392b, #e67e22); border-radius: 12px; padding: 20px; text-align: center;">
            <p style="color: rgba(255,255,255,0.8); margin: 0; font-size: 14px;">Total de plată (cash la livrare)</p>
            <p style="color: white; margin: 8px 0 0; font-size: 32px; font-weight: bold;">${order.total.toFixed(2)} Lei</p>
          </div>

          <!-- Payment -->
          <div style="margin-top: 24px; padding: 16px; background: #f0fdf4; border-radius: 12px; border: 1px solid #bbf7d0;">
            <p style="margin: 0; color: #166534; font-size: 14px; font-weight: bold;">💰 Plata: Cash la livrare</p>
          </div>
        </div>

        <!-- Footer -->
        <div style="text-align: center; padding: 20px; color: #999; font-size: 12px;">
          <p>NostraPizza Dej • Str. 1 Mai nr. 15</p>
          <p>Tel: 0740 123 456 • contact@nostrapizza.ro</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { customerName, phone, address, notes, paymentMethod, items, total } = body;

    // Validate required fields
    if (!customerName || !phone || !address || !items || items.length === 0) {
      return NextResponse.json(
        { error: "Lipsesc câmpuri obligatorii" },
        { status: 400 }
      );
    }

    const orderId = "NP-" + Date.now().toString(36).toUpperCase();
    const timestamp = new Date().toLocaleString("ro-RO", {
      timeZone: "Europe/Bucharest",
      dateStyle: "full",
      timeStyle: "medium",
    });

    // Try to save to Firebase if configured
    let firebaseOrderId: string | null = null;
    try {
      // Dynamic import to avoid errors if Firebase is not configured
      const { createOrder } = await import("@/lib/firebase/firestore");
      firebaseOrderId = await createOrder({
        customerName,
        phone,
        address,
        notes: notes || "",
        paymentMethod: paymentMethod || "cash",
        items,
        total,
      });
    } catch (firebaseError) {
      console.warn("Firebase not configured, skipping Firestore save:", firebaseError);
    }

    // Try to send email if SMTP is configured
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const emailHtml = generateOrderEmail({
          customerName,
          phone,
          address,
          notes: notes || "",
          items,
          total,
          orderId: firebaseOrderId || orderId,
          timestamp,
        });

        await transporter.sendMail({
          from: `"NostraPizza" <${process.env.SMTP_USER}>`,
          to: process.env.ORDER_EMAIL || process.env.SMTP_USER,
          subject: `🍕 Comandă Nouă #${firebaseOrderId || orderId} — ${customerName}`,
          html: emailHtml,
        });

        console.log("Order email sent successfully");
      } catch (emailError) {
        console.error("Failed to send email:", emailError);
        // Don't fail the order if email fails
      }
    } else {
      console.log("SMTP not configured. Order details:");
      console.log(JSON.stringify({ orderId, customerName, phone, address, notes, items, total, timestamp }, null, 2));
    }

    return NextResponse.json({
      success: true,
      orderId: firebaseOrderId || orderId,
      message: "Comanda a fost plasată cu succes!",
    });
  } catch (error) {
    console.error("Order API error:", error);
    return NextResponse.json(
      { error: "Eroare internă la procesarea comenzii" },
      { status: 500 }
    );
  }
}
