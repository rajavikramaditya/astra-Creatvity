# Afterform

An original digital studio concept built with Next.js App Router, TypeScript, React and Tailwind CSS. The three self-initiated projects, brand and studio imagery are fictional. The artwork was generated for this site and delivered as WebP and a silent 18-second H.264 montage.

## Run

Use Node 22 or 24 and npm. Run `npm ci`, then `npm run dev`. For a production check run `npm run build`, `npm run check` and `npm start`. Vercel can use the Next.js preset and default build settings at the repository root.

## Enquiries

Before accepting real enquiries, set NEXT_PUBLIC_CONTACT_EMAIL to a monitored mailbox and redeploy. The default hello@afterform.studio is an unverified concept address. Without ENQUIRY_WEBHOOK_URL, the form prepares a mailto draft and shows a copyable version. The visitor must send the email.

For direct submissions, set ENQUIRY_WEBHOOK_URL in Vercel to a private HTTPS endpoint accepting JSON with name, email and brief strings. Return a 2xx response only after accepting the submission. The server times out after eight seconds. Configure rate limits and spam controls at the hosting provider or endpoint before launch. Test delivery with your actual inbox and review all brand and portfolio copy before commercial use.
