// src/components/AboutSection.js
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import AboutImage from '../assets/about-illustration.svg'; // or correct relative path


const AboutWrapper = styled.section`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 4rem 6%;
  background-color: #f9f9f9;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    padding: 2rem;
  }
`;

const AboutContent = styled(motion.div)`
  flex: 1;
  padding-right: 2rem;

  h2 {
    font-size: 2.5rem;
    color: #222;
    margin-bottom: 1rem;
  }

  p {
    font-size: 1.1rem;
    line-height: 1.8;
    color: #555;
    margin-bottom: 1.5rem;
  }

  blockquote {
    font-style: italic;
    color: #777;
    border-left: 4px solid #888;
    padding-left: 1rem;
    margin-top: 2rem;
  }
`;

const ImageContainer = styled(motion.div)`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    max-width: 100%;
    height: auto;
  }
`;

const AboutSection = () => {
  return (
    <AboutWrapper id="about">
      <AboutContent
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2>Why JobMate AI?</h2>
        <p>
          JobMate AI was built to empower job seekers with the tools they need to succeed in today’s competitive market.
          From AI-powered resume analysis to resume building and mock interviews, we help you stand out with confidence.
        </p>
        <p>
          Our mission is to simplify your job preparation journey with automation, intelligence, and personalized feedback.
        </p>
        <blockquote>
          "We’re not just building a tool, we’re building your success story."
        </blockquote>
      </AboutContent>

      <ImageContainer
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <img src={AboutImage} alt="About JobMate AI" style={{ width: '100%', maxWidth: '400px' }} />
      </ImageContainer>
    </AboutWrapper>
  );
};

export default AboutSection;
