import nodemailer from "nodemailer";

export const runtime = "nodejs";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

type GlobalVisitorState = typeof globalThis & {
  portfolioVisitorCount?: number;
  portfolioVisitTokens?: Set<string>;
};

const globalState = globalThis as GlobalVisitorState;
const visitedTokens = globalState.portfolioVisitTokens ?? new Set<string>();
globalState.portfolioVisitTokens = visitedTokens;

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  return forwardedFor?.split(",")[0]?.trim() || realIp || "unknown";
}

function getReferrer(request: Request) {
  return request.headers.get("referer") || "direct";
}

export async function GET() {
  const count = globalState.portfolioVisitorCount ?? 0;

  return Response.json({
    success: true,
    count,
    message: "Current visitor count.",
  });
}

export async function POST(request: Request) {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD || !process.env.EMAIL_TO) {
    return Response.json(
      { error: "Missing email configuration." },
      { status: 500 }
    );
  }

  const visitorToken = request.headers.get("x-visit-token") || "anonymous";
  const alreadyNotified = visitedTokens.has(visitorToken);

  if (alreadyNotified) {
    const count = globalState.portfolioVisitorCount ?? 0;

    return Response.json({
      success: true,
      count,
      message: "Duplicate visit notification suppressed.",
    });
  }

  const currentCount = (globalState.portfolioVisitorCount ?? 0) + 1;
  globalState.portfolioVisitorCount = currentCount;
  visitedTokens.add(visitorToken);

  const ip = getClientIp(request);
  const referrer = getReferrer(request);
  const userAgent = request.headers.get("user-agent") || "unknown";
  const page = request.headers.get("x-page-name") || "home";

  try {
    await transporter.sendMail({
      from: `Bizloom Visitor Alert <${process.env.GMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      subject: `New visitor in Bizloom website #${currentCount}`,
      text: [
        `A new visitor was recorded on the Bizloom website.`,
        ``,
        `Visit count: ${currentCount}`,
        `Page: ${page}`,
        `IP: ${ip}`,
        `Referrer: ${referrer}`,
        `User Agent: ${userAgent}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color:#111; line-height:1.6;">
          <h2>New visitor in Bizloom website</h2>
          <p><strong>Visit count:</strong> ${currentCount}</p>
          <p><strong>Page:</strong> ${page}</p>
          <p><strong>IP:</strong> ${ip}</p>
          <p><strong>Referrer:</strong> ${referrer}</p>
          <p><strong>User Agent:</strong> ${userAgent}</p>
        </div>
      `,
    });

    return Response.json({
      success: true,
      count: currentCount,
      message: "Visit recorded and email sent.",
    });
  } catch (error) {
    visitedTokens.delete(visitorToken);
    console.error("Visit email error:", error);

    return Response.json(
      { error: "Visit recorded but email notification failed." },
      { status: 500 }
    );
  }
}
