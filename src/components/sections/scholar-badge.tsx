import { QRCodeSVG } from "qrcode.react"
import LanyardBadge from "@/components/ui/lanyard-badge"
import { siteConfig } from "@/lib/site"
import styles from "./scholar-badge.module.css"

// A continuous family of curves forms the two lobes of the printed wave.
const engraving = Array.from({ length: 25 }, (_, i) => {
  const t = i / 24
  const edge = 106 - 88 * t
  const middle = 12 + 103 * t
  return `M-8 ${edge} C35 ${edge} ${40 + 42 * t} ${middle} ${90 + 25 * t} ${middle} S170 ${edge} 208 ${edge}`
})

export function ScholarBadge() {
  return (
    <div className={styles.stage}>
      <LanyardBadge
        strapLogo={siteConfig.mysspLogoUrl}
        label="Flip MYSSP 2027 scholar badge. The back has a QR code for myresearchguide.org."
        front={
          <div className={styles.front}>
            <img
              className={styles.brand}
              src={siteConfig.mysspLogoLightUrl}
              alt="Malaysia Science Scholar’s Programme"
              draggable={false}
            />
            <svg
              className={styles.wave}
              viewBox="0 0 200 130"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.15"
            >
              {engraving.map((d) => (
                <path key={d} d={d} />
              ))}
            </svg>
            <span className={styles.print}>
              <span className={styles.year}>MYSSP 2027</span>
              <span className={styles.role}>Scholar</span>
            </span>
          </div>
        }
        back={
          <div className={styles.back}>
            <img
              src="/mrg-stacked.png"
              alt="MYResearchGuide"
              draggable={false}
            />
            <QRCodeSVG
              value={siteConfig.mainSiteUrl}
              size={112}
              marginSize={4}
              level="M"
            />
            <span>myresearchguide.org</span>
          </div>
        }
      />
      <span className={styles.hint}>
        Drag to swing <span>·</span>{" "}
        <span className={styles.action}>Click</span> to flip
      </span>
    </div>
  )
}
