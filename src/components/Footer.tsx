import { Instagram, Youtube, Facebook } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-cinema-darker border-t border-border py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <img src={logo} alt="M Voz Produções" className="h-10 w-auto rounded mb-4" />
            <p className="text-sm text-muted-foreground font-sans">
              Produção Audiovisual em Portugal
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-4 tracking-wider uppercase">Menu</h4>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Início", href: "/#inicio" },
                { label: "Serviços", href: "/#servicos" },
                { label: "Portfólio", href: "/#portfolio" },
                { label: "Galeria", href: "/#galeria" },
                { label: "Contactos", href: "/#contactos" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors font-sans"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/politica-de-privacidade"
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-sans"
              >
                Política de Privacidade
              </Link>
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-4 tracking-wider uppercase">Redes Sociais</h4>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: "https://www.instagram.com/mvozproducoes/", label: "Instagram" },
                { icon: Youtube, href: "https://www.youtube.com/@FalandoSerioPodcastpt", label: "YouTube" },
                { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61553946592840", label: "Facebook" },
              ].map(({ icon: Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-xs text-muted-foreground font-sans">
            © {new Date().getFullYear()} M Voz Produções. Todos os direitos reservados.
            <span className="mx-2">·</span>
            <Link to="/politica-de-privacidade" className="hover:text-primary transition-colors">
              Política de Privacidade
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
