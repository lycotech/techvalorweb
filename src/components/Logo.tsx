import Image from "next/image";

const RATIO = 600 / 291; // width / height of public/logo-wide.png

/** `size` is the height. Multiply blending drops the artwork's white background onto the page colour. */
export default function Logo({ size = 44 }: { size?: number }) {
  return (
    <Image
      src="/logo-wide.png"
      alt=""
      width={Math.round(size * RATIO)}
      height={size}
      priority
      className="shrink-0 mix-blend-multiply"
    />
  );
}
