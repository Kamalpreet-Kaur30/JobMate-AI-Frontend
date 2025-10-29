import styled from 'styled-components';
import { motion } from 'framer-motion';

// Base Navbar
export const Nav = styled.nav`
  background: #0f172a;
  height: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 999;
`;

// Container
export const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  height: 80px;
  width: 100%;
  max-width: 1300px;
  padding: 0 24px;
`;

// Logo
export const Logo = styled.a`
  background: linear-gradient(to right, #00f2fe, #4facfe);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
  justify-self: flex-start;
  cursor: pointer;
  font-size: 1.8rem;
  display: flex;
  align-items: center;
  font-weight: bold;
  text-decoration: none;
`;

// Hamburger icon
export const MobileIcon = styled.div`
  display: none;

  @media screen and (max-width: 768px) {
    display: block;
    color: white;
    font-size: 1.8rem;
    cursor: pointer;
    display: flex;
  }
`;

// Desktop Menu
export const NavMenu = styled.ul`
  display: flex;
  align-items: center;
  list-style: none;
  text-align: center;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const NavItem = styled.li`
  height: 80px;
`;

export const NavLinks = styled.a`
  color: white;
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 0 1rem;
  height: 100%;
  cursor: pointer;

  &:hover {
    color: #38bdf8;
  }
`;
// Desktop Buttons
export const NavBtn = styled.div`
  display: flex;
  align-items: center;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const NavBtnLink = styled.a`
  border-radius: 30px;
  background: linear-gradient(135deg, #00f2fe, #4facfe);
  white-space: nowrap;
  padding: 10px 20px;
  color: #fff;
  font-size: 16px;
  outline: none;
  border: none;
  text-decoration: none;
  margin-left: 10px;
  transition: all 0.3s ease-in-out;
  box-shadow: 0 0 10px #00f2fe, 0 0 20px #4facfe;
  backdrop-filter: blur(10px);
  background-clip: padding-box;
  border: 1px solid rgba(255, 255, 255, 0.2);
  &:hover {
    background: linear-gradient(135deg, #00f2fe, #4facfe);
    color: #000;
     transform: scale(1.05);
     box-shadow: 0 0 15px #00f2fe, 0 0 30px #4facfe;
  }
`;


// Mobile Menu
export const MobileMenu = styled(motion.ul)`
  display: none;

  @media screen and (max-width: 768px) {
    display: flex;
    flex-direction: column;
    background: #0f172a;
    position: absolute;
    top: 80px;
    left: 0;
    width: 100%;
    padding: 20px 0;
    z-index: 1000;
    transition: all 0.3s ease-in-out;
    opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
    transform: ${({ isOpen }) =>
      isOpen ? 'translateY(0)' : 'translateY(-20px)'};
    pointer-events: ${({ isOpen }) => (isOpen ? 'auto' : 'none')};
  }
`;

export const MobileNavItem = styled.li`
  margin: 10px 0;
  text-align: center;
`;

export const MobileNavLinks = styled.a`
  color: white;
  font-size: 18px;
  text-decoration: none;

  &:hover {
    color: #38bdf8;
  }
`;

export const MobileNavBtn = styled.div`
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  `;
export const MobileNavBtnLink = styled.a`
  border-radius: 30px;
  background:linear-gradient(135deg, #00f2fe, #4facfe);
  box-shadow: 0 0 10px #00f2fe, 0 0 20px #4facfe;
  backdrop-filter: blur(10px);
  background-clip: padding-box;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 10px 20px;
  color: #fff;
  font-size: 16px;
  margin: 5px 0;
  text-decoration: none;
  &:hover {
    background: #38bdf8;
    color: #000;
    transform: scale(1.05);
    box-shadow: 0 0 15px #00f2fe, 0 0 30px #4facfe;
  }
`;
