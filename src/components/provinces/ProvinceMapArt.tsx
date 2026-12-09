import Image from "next/image";
import { asset } from "@/lib/assets";
import OntarioMapTrace from "./OntarioMapTrace";
import { provinceMaps, type ProvinceMapKey } from "./provinceMaps";
import styles from "./province.module.css";

export default function ProvinceMapArt({ map: key }: { map: ProvinceMapKey | "ontario" }) {
  if (key === "ontario") return <>
    <Image className={styles.ontarioMap} src={asset.provinces.ontarioMap} alt="Map of Ontario" width={291} height={300} priority />
    <OntarioMapTrace />
  </>;
  const map = provinceMaps[key];
  const gradient = `province-map-${key}`;
  const size = { width: `${(map.width / 316) * 100}%` };
  return <>
    <svg className={styles.provinceMap} style={size} viewBox={map.viewBox} role="img" aria-label={`Map of ${map.name}`}>
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#D5D3FD" />
          <stop offset="1" stopColor="#3B309D" />
        </linearGradient>
      </defs>
      <path d={map.d} fill={`url(#${gradient})`} />
    </svg>
    <svg className={`${styles.ontarioMapTrace} ${styles.provinceMapTrace}`} style={size} viewBox={map.viewBox} aria-hidden="true" focusable="false">
      <path className={styles.ontarioMapTracePath} d={map.d} pathLength={1} fill="#ddd7fa" stroke="#6751d5" strokeWidth={map.stroke} strokeLinejoin="round" paintOrder="stroke fill" />
    </svg>
  </>;
}
