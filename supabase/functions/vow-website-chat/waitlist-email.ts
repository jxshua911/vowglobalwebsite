export function buildWaitlistConfirmationEmail() {
  const subject = "You're on the VOW early-access waitlist!";
  const text = [
    "Hi there,",
    "",
    "Thank you for joining the VOW waitlist!",
    "We're glad to have you with us.",
    "",
    "VOW is being built to help you turn the things you want to accomplish into clear, manageable steps. Because sometimes, the hardest part isn't having a goal — it's knowing where to begin.",
    "",
    "By joining the waitlist, you've taken the first step towards making that change.",
    "",
    "WHAT HAPPENS NEXT?",
    "We'll keep you updated as VOW gets closer to launch. When early access becomes available, you'll receive an email from us with the information you need to get started.",
    "",
    "In the meantime, follow our journey:",
    "Instagram: https://www.instagram.com/vowglobal/",
    "Website: https://vowglobal.online/",
    "",
    "Thank you for being part of the beginning.",
    "",
    "Make your VOW. Keep your VOW.",
    "",
    "The VOW Team",
    "",
    "To stop receiving VOW early-access emails, email hello@vowglobal.online with “Unsubscribe” in the subject line.",
  ].join("\n");

  const html = `
    <div style="background:#f7f7f5;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;color:#171717">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;padding:36px 32px;border:1px solid #e8e7e3">
        <div style="text-align:center;margin:0 0 28px"><img src="https://raw.githubusercontent.com/jxshua911/vowglobalwebsite/a672916e5acd8dd5d7713498c7cc4136ff986eee/public/vow-wordmark.svg" alt="VOW" width="116" style="display:block;width:116px;max-width:100%;height:auto;margin:0 auto"></div>
        <p style="font-size:16px;line-height:1.7;margin:0 0 18px">Hi there,</p>
        <p style="font-size:16px;line-height:1.7;margin:0 0 18px">Thank you for joining the VOW waitlist! We're glad to have you with us.</p>
        <p style="font-size:15px;line-height:1.8;color:#505050;margin:0 0 18px">VOW is being built to help you turn the things you want to accomplish into clear, manageable steps. Because sometimes, the hardest part isn't having a goal — it's knowing where to begin.</p>
        <p style="font-size:15px;line-height:1.8;color:#505050;margin:0 0 26px">By joining the waitlist, you've taken the first step towards making that change.</p>
        <h2 style="font-size:13px;letter-spacing:1.4px;margin:0 0 12px">WHAT HAPPENS NEXT?</h2>
        <p style="font-size:15px;line-height:1.8;color:#505050;margin:0 0 24px">We'll keep you updated as VOW gets closer to launch. When early access becomes available, you'll receive an email from us with the information you need to get started.</p>
        <p style="font-size:15px;line-height:1.8;color:#505050;margin:0 0 8px">In the meantime, follow our journey:</p>
        <p style="font-size:15px;line-height:1.8;margin:0 0 24px">
          <a href="https://www.instagram.com/vowglobal/" style="color:#273a73">Instagram</a><br>
          <a href="https://vowglobal.online/" style="color:#273a73">VOW website</a>
        </p>
        <p style="font-size:15px;line-height:1.8;color:#505050;margin:0 0 22px">Thank you for being part of the beginning.</p>
        <p style="font-size:16px;font-weight:700;line-height:1.6;margin:0 0 22px">Make your VOW. Keep your VOW.</p>
        <p style="font-size:14px;line-height:1.7;margin:0">The VOW Team</p>
        <hr style="border:0;border-top:1px solid #e8e7e3;margin:28px 0 18px">
        <p style="font-size:12px;line-height:1.7;color:#777;margin:0">To stop receiving VOW early-access emails, email <a href="mailto:hello@vowglobal.online?subject=Unsubscribe%20from%20VOW%20updates" style="color:#777">hello@vowglobal.online</a> with “Unsubscribe” in the subject line.</p>
      </div>
    </div>`;
  return { subject, text, html };
}
