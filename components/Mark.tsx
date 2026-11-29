/* The launcher icon: the grad-cap glyph (clasSync/assets/icon/clasSync-icon.svg)
   on the accent. */
export function Mark({ size = 24 }: { size?: number }) {
  return (
    <span className="mark" style={{ width: size, height: size }} aria-hidden="true">
      <img src="/cap.svg" alt="" width={size} height={size} />
    </span>
  );
}
