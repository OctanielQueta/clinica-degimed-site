export function Logo() {
  // Using a standard <img> tag with a remote placeholder to bypass any local caching or Next.js Image component issues.
  return (
    <img
      src="https://placehold.co/150x50/16a34a/ffffff?text=DegiMed&font=sans"
      alt="Clínica DegiMed Logo"
      style={{ height: '40px', width: 'auto' }}
    />
  );
}
