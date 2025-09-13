import { useEffect } from "react";
import { MdOutlineModeNight } from "react-icons/md";
const Navbar = ({ menuOpen, setMenuOpen }) => {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);
  return (
    <header className="fixed bg-[rgba(10,10,10,0.8)] z-20 w-full backdrop-blur-lg border-white/10  ">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-around items-center h-16">
          <div className="text-3xl">
            <a href="#home" className="no-underline">
              Abdul<span className="text-blue-500">Ramon</span>
            </a>
          </div>
          <div
            className="w-7 h-5 relative cursor-pointer z-20 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            &#9776;
          </div>
          <nav>
            <ul className="list-none  text-[20px] hidden md:flex items-center space-x-8 ">
              <li>
                <a
                  href="#home"
                  className="no-underline text-gray-300 hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="no-underline text-gray-300 hover:text-white transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#project"
                  className="no-underline text-gray-300 hover:text-white transition-colors"
                >
                  Project
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="no-underline text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
          <MdOutlineModeNight className="w-8 h-8 cursor-pointer" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
