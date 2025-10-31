export function Logo() {
  // Using a standard <img> tag pointing to a reliable external host
  // to ensure the logo is always displayed, bypassing any local file serving issues.
  return (
    <img
      src="https://i.postimg.cc/PqYp5d7D/Logotipo2.png"
      alt="Clínica DegiMed Logo"
      style={{ height: '40px', width: 'auto' }}
    />
  );
}
