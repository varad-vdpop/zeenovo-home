"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

// The YBM feedback widget for review comments. It loads on review hosts only (every branch's Vercel link and Amplify
// builds, matching stagingHosts in next.config.ts), never on the production domain. NEXT_PUBLIC_FEEDBACK_PROJECT turns
// it on anywhere else too, for example for local review.
const PROJECT = process.env.NEXT_PUBLIC_FEEDBACK_PROJECT || "zeenovo-v2";
const REVIEW_HOST = /\.(vercel\.app|amplifyapp\.com)$/;

export default function FeedbackWidget() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(Boolean(process.env.NEXT_PUBLIC_FEEDBACK_PROJECT) || REVIEW_HOST.test(window.location.hostname));
  }, []);
  return on ? <Script src="https://feedback.ybmos.app/widget.js" data-project={PROJECT} strategy="afterInteractive" /> : null;
}
