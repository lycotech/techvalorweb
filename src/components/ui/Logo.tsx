import Image from "next/image";

/** Brand mark on a white tile so the blue artwork stays legible on the dark theme. */
export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <Image
      src="/logo-mark.png"
      alt=""
      width={size}
      height={size}
      priority
      className="rounded-[22%] bg-white shadow-[0_0_18px_rgba(34,211,238,.25)]"
    />
  );
}
