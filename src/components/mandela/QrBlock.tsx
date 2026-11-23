import { QRCodeSVG } from "qrcode.react";

/** QR rendered in the current text color on a white tile (scannable when printed). */
export function QrBlock({ value, size = 132, label }: { value: string; size?: number; label?: string }) {
  return (
    <figure className="inline-flex flex-col items-center gap-1.5">
      <div className="rounded-2xl border bg-card p-3 text-foreground">
        <QRCodeSVG value={value} size={size} fgColor="currentColor" bgColor="transparent" level="M" />
      </div>
      {label && <figcaption className="text-[11px] font-semibold text-muted-foreground">{label}</figcaption>}
    </figure>
  );
}
