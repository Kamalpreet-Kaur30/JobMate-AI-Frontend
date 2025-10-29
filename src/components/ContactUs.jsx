// src/components/ContactUsSection.jsx

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ContactSection = styled.section`
  background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
  color: #fff;
  padding: 5rem 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const Heading = styled.h2`
  font-size: 2.5rem;
  background: linear-gradient(to right, #00c6ff, #0072ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 2rem;
  text-align: center;
`;

const ContactForm = styled(motion.form)`
  background-color: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 20px;
  max-width: 500px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  backdrop-filter: blur(10px);
  transition: transform 0.3s ease;
  &:hover {
    transform: scale(1.02);
    background: rgba(255, 255, 255, 0.15);
  }
`;

const Input = styled.input`
  padding: 0.8rem 1rem;
  border-radius: 10px;
  border: none;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  &::placeholder {
    color: #ddd;
  }
`;

const TextArea = styled.textarea`
  padding: 0.8rem 1rem;
  border-radius: 10px;
  border: none;
  font-size: 1rem;
  resize: none;
  height: 120px;
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  &::placeholder {
    color: #ddd;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(to right, #00c6ff, #0072ff);
  padding: 0.8rem 1rem;
  border: none;
  color: #fff;
  font-size: 1rem;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: linear-gradient(to right, #0072ff, #00c6ff);
  }
`;

const ContactUsSection = () => {
  return (
    <ContactSection id="contact">
      <Heading>Contact Us</Heading>
      <ContactForm
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Input type="text" placeholder="Your Name" required />
        <Input type="email" placeholder="Your Email" required />
        <TextArea placeholder="Your Message" required />
        <SubmitButton type="submit">Send Message</SubmitButton>
      </ContactForm>
    </ContactSection>
  );
};

export default ContactUsSection;
