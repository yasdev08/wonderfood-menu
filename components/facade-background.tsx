import Image from "next/image";

/**
 * The real shop front, fixed behind the whole page and starting under the header.
 * The hero leaves the lit sign clear; every other section covers it with a red tint.
 * The file is cropped so that the sign sits exactly in the middle.
 */
export function FacadeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[7.6rem] -z-10 h-[calc(100lvh-7.6rem)]"
    >
      <Image
        src="/images/facade-bg.jpg"
        alt=""
        fill
        preload
        sizes="max(100vw, 81vh)"
        className="object-cover object-top"
      />
    </div>
  );
}
