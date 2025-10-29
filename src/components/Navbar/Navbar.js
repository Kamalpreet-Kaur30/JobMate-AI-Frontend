import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { navLinks } from './NavbarData';
import {
  Nav,
  NavbarContainer,
  Logo,
  MobileIcon,
  NavMenu,
  NavItem,
  NavLinks,
  NavBtn,
  NavBtnLink,
  MobileMenu,
  MobileNavItem,
  MobileNavLinks,
  MobileNavBtn,
  MobileNavBtnLink,
} from './Navbar.styles';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const closeMobileMenu = () => setIsOpen(false);

  return (
    <Nav>
      <NavbarContainer>
        <Logo href="/" >JobMate AI</Logo>

        {/* Hamburger Icon */}
        <MobileIcon onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </MobileIcon>

        {/* Desktop Menu */}
        <NavMenu>
          {navLinks.map(({ label, to }) => (
            <NavItem key={to}>
              <NavLinks href={`#${to}`}>{label}</NavLinks>
            </NavItem>
          ))}
        </NavMenu>
       {/* Desktop Buttons */}
        <NavBtn>
          <NavBtnLink href="/login">Login</NavBtnLink>
          <NavBtnLink href="/signup">Signup</NavBtnLink>
        </NavBtn>

        {/* Mobile Menu */}
        <MobileMenu isOpen={isOpen}>
          {navLinks.map(({ label, to }) => (
            <MobileNavItem key={to}>
              <MobileNavLinks href={`#${to}`} onClick={closeMobileMenu}>
                {label}
              </MobileNavLinks>
            </MobileNavItem>
          ))}
           <MobileNavBtn>
            <MobileNavBtnLink href="/login" onClick={closeMobileMenu}>Login</MobileNavBtnLink>
            <MobileNavBtnLink href="/signup" onClick={closeMobileMenu}>Signup</MobileNavBtnLink>
          </MobileNavBtn>
        </MobileMenu>
      </NavbarContainer>
    </Nav>
  );
};

export default Navbar;
