"use client";

import { RefreshRouteOnSave } from "@payloadcms/live-preview-react";
import { usePathname, useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import styles from "./LivePreview.module.css";

const subscribe = () => () => {};

export default function LivePreview() {
  const router = useRouter();
  const pathname = usePathname();
  const origin = useSyncExternalStore(subscribe, () => window.location.origin, () => "");
  const framed = useSyncExternalStore(subscribe, () => window.self !== window.top, () => true);
  if (!origin) return null;
  return <>
    <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={origin} />
    {!framed && <a className={styles.exit} href={`/next/exit-preview?path=${encodeURIComponent(pathname)}`}>Exit preview</a>}
  </>;
}
