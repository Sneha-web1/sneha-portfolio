import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, subject, message } = await req.json();

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Required fields missing (name, email, phone, message)" },
        { status: 400 },
      );
    }
    const currentYear = new Date().getFullYear();
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: "sneha.sahu02012005@gmail.com",
        pass: "amvuratrdeobftcm", // Gmail App Password
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <sneha.sahu02012005@gmail.com>`,
      to: "snehu0201@gmail.com",
      replyTo: email,
      subject: `📬 NEW ENQUIRY: ${subject || "Portfolio Message"} from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Enquiry from Portfolio</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Arial, sans-serif; background: #f0fdfa;">
          <div style="max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 35px -10px rgba(0,0,0,0.1);">
            
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #0d9488 0%, #0f766e 100%); padding: 32px 40px; text-align: center;">
              <h1 style="color: white; margin: 0 0 8px 0; font-size: 26px; font-weight: 700;">New Enquiry Received!</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 0; font-size: 14px;">Someone wants to connect with you</p>
            </div>

            <!-- Body -->
            <div style="padding: 32px 40px;">
              <!-- Badge -->
              <div style="background: #ccfbf1; color: #0d9488; padding: 6px 14px; border-radius: 20px; display: inline-block; font-size: 12px; font-weight: 600; margin-bottom: 24px;">
                ✨ NEW LEAD
              </div>

              <!-- Contact Details -->
              <div style="margin-bottom: 28px;">
                <h3 style="color: #0f172a; font-size: 18px; font-weight: 700; margin: 0 0 16px 0; border-left: 4px solid #0d9488; padding-left: 12px;">
                  Contact Information
                </h3>
                
                <div style="background: #f8fafc; border-radius: 12px; padding: 4px 0;">
                  <div style="display: flex; align-items: center; padding: 12px 16px; border-bottom: 1px solid #e2e8f0;">
                    <div style="width: 32px; text-align: center;">
                      <span style="font-size: 18px;">👤</span>
                    </div>
                    <div style="flex: 1;">
                      <div style="font-size: 11px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;">Name</div>
                      <div style="font-size: 16px; font-weight: 600; color: #0f172a;">${name}</div>
                    </div>
                  </div>
                  
                  <div style="display: flex; align-items: center; padding: 12px 16px; border-bottom: 1px solid #e2e8f0;">
                    <div style="width: 32px; text-align: center;">
                      <span style="font-size: 18px;">📧</span>
                    </div>
                    <div style="flex: 1;">
                      <div style="font-size: 11px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;">Email</div>
                      <div style="font-size: 15px; font-weight: 500;">
                        <a href="mailto:${email}" style="color: #0d9488; text-decoration: none;">${email}</a>
                      </div>
                    </div>
                  </div>
                  
                  <div style="display: flex; align-items: center; padding: 12px 16px;">
                    <div style="width: 32px; text-align: center;">
                      <span style="font-size: 18px;">📞</span>
                    </div>
                    <div style="flex: 1;">
                      <div style="font-size: 11px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;">Phone Number</div>
                      <div style="font-size: 15px; font-weight: 500;">
                        <a href="tel:${phone}" style="color: #0d9488; text-decoration: none;">${phone}</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Subject -->
              ${
                subject
                  ? `
              <div style="margin-bottom: 24px;">
                <h3 style="color: #0f172a; font-size: 14px; font-weight: 700; margin: 0 0 10px 0;">📌 Subject</h3>
                <div style="background: #f1f5f9; padding: 12px 16px; border-radius: 10px; font-size: 14px; color: #1e293b; font-weight: 500;">
                  ${subject}
                </div>
              </div>
              `
                  : ""
              }

              <!-- Message -->
              <div style="margin-bottom: 28px;">
                <h3 style="color: #0f172a; font-size: 14px; font-weight: 700; margin: 0 0 10px 0;">💬 Message</h3>
                <div style="background: #f8fafc; padding: 18px; border-radius: 12px; border: 1px solid #e2e8f0; font-size: 14px; line-height: 1.6; color: #334155;">
                  ${message.replace(/\n/g, "<br/>")}
                </div>
              </div>

              <!-- Quick Actions -->
              <div style="background: #f0fdfa; border-left: 4px solid #0d9488; padding: 16px 20px; border-radius: 12px; margin-bottom: 24px;">
                <div style="font-size: 13px; font-weight: 600; color: #0d9488; margin-bottom: 8px;">⚡ Quick Actions</div>
                <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                  <a href="mailto:${email}" style="background: #0d9488; color: white; padding: 8px 16px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 500; display: inline-block;">✉️ Reply via Email</a>
                  <a href="tel:${phone}" style="background: #334155; color: white; padding: 8px 16px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 500; display: inline-block;">📞 Call Back</a>
                </div>
              </div>

              <!-- Footer Note -->
              <div style="text-align: center; padding-top: 20px; border-top: 1px solid #e2e8f0;">
                <p style="margin: 0; font-size: 12px; color: #94a3b8;">
                  This enquiry came from your portfolio website contact form.
                </p>
                <p style="margin: 8px 0 0 0; font-size: 11px; color: #cbd5e1;">
                  Sneha Sahu — ${currentYear}
                </p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    // Optional: Send auto-reply to the person who filled the form
    await transporter.sendMail({
      from: `"Sneha Sahu" <sneha.sahu02012005@gmail.com>`,
      to: email,
      subject: "Thanks for reaching out! 🙌",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 30px; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0;">
          <div style="text-align: center; margin-bottom: 24px;">
            <div style="font-size: 48px;">✨</div>
            <h2 style="color: #0d9488; margin: 10px 0 5px;">Thank You, ${name}!</h2>
          </div>
          
          <p style="color: #334155; line-height: 1.6; font-size: 15px;">
            I've received your message and will get back to you within <strong>24 hours</strong>.
          </p>
          
          <div style="background: #f0fdfa; padding: 15px; border-radius: 10px; margin: 20px 0;">
            <p style="margin: 0; font-size: 13px; color: #0f766e;">
              📝 <strong>Your message:</strong><br/>
              "${message.substring(0, 100)}${message.length > 100 ? "..." : ""}"
            </p>
          </div>
          
          <p style="color: #64748b; font-size: 13px; line-height: 1.5;">
            In the meantime, feel free to connect with me on LinkedIn or check out my work.
          </p>
          
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          
          <p style="color: #94a3b8; font-size: 12px; text-align: center; margin: 0;">
            Best,<br/>
            <strong style="color: #0d9488;">Sneha Sahu</strong>
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Mail error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }
}
