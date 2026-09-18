import { Menu } from "../data";

export const Navbar = () => {
  return (
    <>
      <nav className="hidden md:flex items-center gap-6 text-sm">
        {Menu.map((item) => (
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
