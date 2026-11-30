// The only way the copy editor enters the Hebrew site. Both conditions are
// read at build time in a production build (NODE_ENV is "production"), so the
// branch below and its import are dropped and the overlay is not in the
// output (scripts/check-he-edit-absent.mjs greps the build for its marker).
// In `npm run he:edit` (next dev with NEXT_PUBLIC_HE_EDIT=1) it renders.
export default async function HeEditSlot() {
  if (process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_HE_EDIT === "1") {
    const { default: HeEditOverlay } = await import("./HeEditOverlay");
    return <HeEditOverlay />;
  }
  return null;
}
