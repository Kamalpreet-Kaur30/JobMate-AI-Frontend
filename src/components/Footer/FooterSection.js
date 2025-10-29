// FooterSection.jsx
import React from "react";
import {
  FooterWrapper,
  Glow,
  FooterInner,
  Brand,
  LinksCol,
  LinksList,
  FooterLink,
  CTACol,
  CTAButton,
  BottomRow,
  Copyright,
  SmallText,
} from "./Footer.styles";
import { motion } from "framer-motion";

const links = [
  { label: "Home", to: "#hero" },
  { label: "About", to: "#about" },
  { label: "Features", to: "#features" },
  { label: "Pricing", to: "#pricing" },
  { label: "FAQ", to: "#faq" },
  { label: "Contact", to: "#contact" },
];

const FooterSection = () => {
  return (
    <FooterWrapper
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      <Glow />

      <FooterInner>
        <Brand>
          <h3>JobMate AI</h3>
          <p>
            Analyze, build and practise — all in one place. JobMate AI helps
            you prepare smarter and faster with AI-driven resume, builder and
            mock interviews.
          </p>
        </Brand>

        <LinksCol>
          <h4>Quick links</h4>
          <LinksList>
            {links.map((l) => (
              <li key={l.to}>
                {/* use native anchor; user IDs in pages will make it jump */}
                <FooterLink href={l.to}>{l.label}</FooterLink>
              </li>
            ))}
          </LinksList>
        </LinksCol>

        <CTACol>
          <CTAButton
            as={motion.a}
            href="#pricing"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
          >
            Get Started
          </CTAButton>

          <SmallText>
            Prefer a business plan?{" "}
            <FooterLink href="#contact">Contact sales</FooterLink>
          </SmallText>
        </CTACol>
      </FooterInner>

      <BottomRow>
        <Copyright>
          © {new Date().getFullYear()} JobMate AI— All rights reserved.
        </Copyright>

        <SmallText>Made with ♥ By Kamalpreet Kaur. </SmallText>
      </BottomRow>
    </FooterWrapper>
  );
};

export default FooterSection;
