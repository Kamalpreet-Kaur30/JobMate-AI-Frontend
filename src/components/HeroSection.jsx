// src/components/HeroSection.jsx
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const HeroWrapper = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  text-align: center;
  background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
  color: white;
  min-height: 90vh;
`;

const Title = styled(motion.h1)`
  font-size: 3rem;
  margin-bottom: 1rem;
  background: linear-gradient(90deg, #00ffcc, #3366ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled(motion.p)`
  font-size: 1.5rem;
  margin-bottom: 2rem;
`;

const CTAContainer = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const CTAButton = styled(motion.button)`
  padding: 0.8rem 2rem;
  border: none;
  border-radius: 2rem;
  font-size: 1rem;
  background: #00ffcc;
  color: black;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  &:hover {
    background: #00bfa6;
    transform: scale(1.05);
  }
`;

const HeroSection = () => {
  return (
    <HeroWrapper>
      <Title
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Empowering Your Career with AI
      </Title>
      <Subtitle
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Analyze. Build. Prepare — with one powerful tool.
      </Subtitle>
      <CTAContainer>
        <CTAButton whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          Try For Free
        </CTAButton>
        <CTAButton onClick={() => document.getElementById("pricing").scrollIntoView({ behavior: "smooth" })}>
           Explore Pricing</CTAButton>

      </CTAContainer>
    </HeroWrapper>
  );
};

export default HeroSection;
