// Footer.styles.js
import styled, { keyframes } from "styled-components";
import { motion } from "framer-motion";

/* subtle background shift */
const bgShift = keyframes`
  0% { background-position: 0% 50% }
  50% { background-position: 100% 50% }
  100% { background-position: 0% 50% }
`;

export const FooterWrapper = styled(motion.footer)`
  position: relative;
  overflow: hidden;
  padding: 4rem 1.5rem;
  color: #e6eef5;
  background: linear-gradient(180deg, #071018 0%, #071722 100%);
`;

/* soft moving gradient glow behind content */
export const Glow = styled.div`
  pointer-events: none;
  position: absolute;
  inset: -20%;
  background: radial-gradient(40% 40% at 10% 10%, rgba(120, 40, 255, 0.10), transparent 10%),
              radial-gradient(50% 50% at 90% 80%, rgba(0, 200, 255, 0.08), transparent 10%);
  background-size: 200% 200%;
  animation: ${bgShift} 14s linear infinite;
  filter: blur(40px);
  z-index: 0;
`;

/* inner container */
export const FooterInner = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;

  @media (max-width: 880px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
`;

/* Brand / left column */
export const Brand = styled.div`
  flex: 1;
  min-width: 220px;

  h3 {
    margin: 0 0 .5rem 0;
    font-size: 1.5rem;
    background: linear-gradient(90deg, #7b2ff7, #f107a3, #00c6ff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  p {
    color: rgba(230,238,245,0.8);
    margin: 0.25rem 0 0;
    line-height: 1.5;
    max-width: 320px;
  }
`;

/* Links column */
export const LinksCol = styled.div`
  flex: 1;
  min-width: 180px;

  h4 {
    margin-bottom: 0.5rem;
    color: #cfe8ff;
  }
`;

export const LinksList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const FooterLink = styled.a`
  display: inline-block;
  color: rgba(230,238,245,0.85);
  text-decoration: none;
  font-weight: 500;
  transition: color .18s ease;
  position: relative;
  padding-bottom: 2px;

  &:hover {
    color: #9ef0ff;
  }

  /* small gradient underline reveal */
  &::after{
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    height: 3px;
    width: 0%;
    border-radius: 3px;
    background: linear-gradient(90deg, #7b2ff7, #00c6ff);
    transition: width .28s ease;
    z-index: -1;
  }
  &:hover::after { width: 100%; }
`;

/* CTA column */
export const CTACol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: flex-end;
  min-width: 220px;

  @media (max-width: 880px) {
    align-items: center;
  }
`;

/* styled motion CTA button (use framer motion props on this) */
export const CTAButton = styled(motion.a)`
  display: inline-block;
  padding: 12px 22px;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
  color: #071722;
  background: linear-gradient(90deg, #7b2ff7, #00c6ff);
  box-shadow: 0 8px 30px rgba(0, 198, 255, 0.12), inset 0 -3px 12px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: transform .18s ease, box-shadow .18s ease;
  user-select: none;

  &:hover { transform: translateY(-3px); }
`;

/* bottom row */
export const BottomRow = styled.div`
  display: flex;
  flex-direction: column; 
  align-items: center;   
  text-align: center;    
  gap: 0.3rem;            
  margin-top:30px;
`;


export const Copyright = styled.p`
  color: rgba(230,238,245,0.6);
  margin: 0;
  font-size: 0.95rem;
`;

export const SmallText = styled.p`
  color: rgba(230,238,245,0.6);
  margin: 0;
  font-size: 0.9rem;
`;

