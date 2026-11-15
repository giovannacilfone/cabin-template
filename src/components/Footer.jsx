import { site } from '../config/site'

export default function Footer() {
  const { brand, contact, footer } = site
  return (
    <>
      <footer className="footer">
        <div className="container footer__inner">
          <div>
            <strong className="footer__brand">{brand.name}</strong>
            <p>{brand.tagline}</p>
          </div>
          <div className="footer__social">
            <a href={contact.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={contact.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href={`mailto:${contact.email}`}>Email</a>
          </div>
          <p className="footer__copy">
            © {new Date().getFullYear()} {brand.name}. {footer.copy}
          </p>
        </div>
      </footer>
      <a
        className="wa"
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribinos por WhatsApp"
      >
        <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden>
          <path d="M16 3a13 13 0 0 0-11 19.600L3 29l6.600-2A13 13 0 1 0 16 3zm0 2.400a10.600 10.600 0 1 1-5.400 19.700l-.4-.2-3.900 1.200 1.300-3.800-.3-.4A10.600 10.600 0 0 1 16 5.400zm-4 5.300c-.3 0-.7.100-1 .5-.4.400-1.300 1.300-1.300 3.100s1.300 3.600 1.500 3.800c.2.300 2.600 4.100 6.400 5.600 3.100 1.200 3.700.9 4.400.9.700-.1 2.200-.9 2.500-1.800.3-.9.300-1.600.2-1.800-.1-.2-.4-.3-.8-.5l-2.300-1.100c-.3-.1-.6-.2-.8.200l-1 1.200c-.2.200-.4.300-.7.100-.4-.2-1.500-.5-2.800-1.700-1-.9-1.700-2-1.900-2.400-.2-.4 0-.5.200-.7l.5-.6c.2-.2.200-.4.300-.6.100-.2 0-.4 0-.6l-1-2.300c-.2-.6-.5-.5-.7-.5z" />
        </svg>
      </a>
    </>
  )
}
