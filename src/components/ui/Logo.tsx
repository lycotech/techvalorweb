import Image from "next/image";

const RATIO = 600 / 291; // width / height of public/logo-wide.png

/** Brand mark on a white tile so the blue artwork stays legible on the dark theme. `size` is the height. */
export default function Logo({ size = 44 }: { size?: number }) {
  return (
    <Image
      src="/logo-wide.png"
      alt=""
      width={Math.round(size * RATIO)}
      height={size}
      priority
      className="shrink-0 rounded-lg bg-white shadow-[0_0_18px_rgba(34,211,238,.25)]"
    />
  );
}
