import { useState } from 'react';
import { styles } from '../styles';
import { navLinks } from '../constants';
import { Icon } from '../assets';
import Logo from './Logo';

const Navbar = () => {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-4 fixed
      top-0 z-50 bg-flashWhite sm:opacity-[0.97]`}>
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <a
          href="#"
          className="flex items-center gap-3"
          onClick={() => {
            setActive('');
            window.scrollTo(0, 0);
          }}>
          <Logo className="sm:w-[46px] sm:h-[46px] w-[42px] h-[42px]" />
          <span className="font-beckman text-eerieBlack text-[20px] tracking-[2px] uppercase hidden xs:block">
            Saleamlak
          </span>
        </a>

        <ul className="list-none hidden lg:flex flex-row xl:gap-12 gap-8 mt-2">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${
                active === nav.title ? 'text-french' : 'text-eerieBlack'
              } hover:text-taupe xl:text-[20px] text-[17px] font-medium font-mova
                uppercase tracking-[3px] cursor-pointer nav-links`}
              onClick={() => setActive(nav.title)}>
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
        </ul>

        {/* mobile */}
        <div className="lg:hidden flex flex-1 justify-end items-center">
          {toggle ? (
            <div
              className="p-6 bg-flashWhite opacity-[0.98] fixed
                top-0 left-0 w-screen h-[100vh] z-10">
              <div className="flex justify-end">
                <button
                  aria-label="Close menu"
                  className="text-eerieBlack"
                  onClick={() => setToggle(false)}>
                  <Icon name="close" className="w-[28px] h-[28px]" />
                </button>
              </div>
              <ul className="list-none flex flex-col gap-2 items-start justify-end mt-[6rem]">
                {navLinks.map((nav) => (
                  <li
                    key={nav.id}
                    className={`${
                      active === nav.title ? 'text-french' : 'text-eerieBlack'
                    } xs:text-[64px] text-[48px] font-bold font-arenq
                      uppercase tracking-[1px] cursor-pointer leading-tight`}
                    onClick={() => {
                      setToggle(false);
                      setActive(nav.title);
                    }}>
                    <a href={`#${nav.id}`}>{nav.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <button
              aria-label="Open menu"
              className="text-eerieBlack"
              onClick={() => setToggle(true)}>
              <Icon name="menu" className="w-[32px] h-[32px]" />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
