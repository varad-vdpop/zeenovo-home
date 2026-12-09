import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// The YBM feedback widget (review comments) runs on review hosts only: every branch's Vercel link and Amplify builds,
// never the production domain. NEXT_PUBLIC_FEEDBACK_PROJECT also turns it on anywhere, e.g. for local review.
const feedbackOrigin = " https://feedback.ybmos.app";
const feedbackEverywhere = Boolean(process.env.NEXT_PUBLIC_FEEDBACK_PROJECT);
const mediaOrigin = process.env.MEDIA_URL ? new URL(process.env.MEDIA_URL).origin : undefined;
const mediaUploadOrigin = process.env.MEDIA_UPLOAD_ORIGIN;

// Pages are served as cached HTML, so scripts cannot carry a per-request nonce and Next.js needs
// 'unsafe-inline' for its own inline bootstrap. Everything else is locked to this origin.
const contentSecurityPolicy = (allowFeedback: boolean) => [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${allowFeedback ? feedbackOrigin : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${mediaOrigin ? ` ${mediaOrigin}` : ""}`,
  "font-src 'self' data:",
  `connect-src 'self'${allowFeedback ? feedbackOrigin : ""}${mediaUploadOrigin ? ` ${mediaUploadOrigin}` : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy(feedbackEverywhere) },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

// Hosts that only ever serve review builds (keep in step with FeedbackWidget.tsx). Search engines are told not to
// index them, and their policy allows the feedback widget. A later header with the same key replaces the earlier one.
const stagingHosts = [".*\\.vercel\\.app", ".*\\.amplifyapp\\.com"];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { remotePatterns: mediaOrigin ? [new URL(`${mediaOrigin}/**`)] : [] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      ...stagingHosts.map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Content-Security-Policy", value: contentSecurityPolicy(true) },
        ],
      })),
    ];
  },
};

export default withPayload(nextConfig);
