import { Menu as menu } from "../data";

export const Navbar = () => {
  return (
    <>
      <nav className="hidden md:flex items-center gap-6 text-sm">
        {menu.map((item) => (
          <a
            href={item.link}
            className="text-neutral-400 hover:text-white transition-colors"
            key={item.id}
          >
            {item.name}
          </a>
        ))}
      </nav>
    </>
  );
};
