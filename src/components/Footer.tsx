const Footer = () => {
  return (
    <footer className="bg-primary py-8 px-4">
      <div className="container-site text-center">
        <p className="text-primary-foreground/60 text-sm">
          © {new Date().getFullYear()} Atacadão das Baterias — CNPJ: 64.668.655/0001-15
        </p>
        <p className="text-primary-foreground/40 text-xs mt-2">
          Av. Presidente John Kennedy, 197 — Lar Paraná, Campo Mourão/PR
        </p>
      </div>
    </footer>
  );
};

export default Footer;
