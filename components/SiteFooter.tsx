import Link from "next/link";

const navItems = ["Home", "About", "Services", "Products", "Contact"];
const socialItems = ["LinkedIn", "GitHub", "Twitter"];

export function SiteFooter({
  status = false,
  products = false
}: {
  status?: boolean;
  products?: boolean;
}) {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <h2>VastGalaxySpace</h2>
        <p>&copy; 2024 VastGalaxySpace. You bring the problem. We build the solution.</p>
      </div>
      <div className="footer-column">
        <h3>Navigation</h3>
        {navItems.map((item) => (
          <Link href={item === "Home" ? "/" : `/${item.toLowerCase().replaceAll(" ", "-")}`} key={item}>
            {item}
          </Link>
        ))}
      </div>
      {products ? (
        <div className="footer-column">
          <h3>Products</h3>
          <Link href="/products">Products</Link>
          <Link href="/contact">Contact</Link>
        </div>
      ) : null}
      <div className="footer-column">
        <h3>{status ? "Social" : "Connect"}</h3>
        {socialItems.map((item) => (
          <a href="#" key={item}>
            {item}
          </a>
        ))}
      </div>
      {status ? (
        <div className="footer-column">
          <h3>Status</h3>
          <p className="status"><span /> Systems Operational</p>
        </div>
      ) : null}
    </footer>
  );
}
