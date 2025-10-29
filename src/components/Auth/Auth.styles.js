import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';

// 🔥 Animated border gradient keyframes
const gradientBorder = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

export const AuthContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #0f0f0f;
  padding: 2rem;
`;

export const FormWrapper = styled(motion.div)`
  position: relative;
  background: #1a1a1a;
  padding: 2rem;
  width: 100%;
  max-width: 400px;
  border-radius: 15px;
  overflow: hidden;

  /* 🔥 Animated border using pseudo-element */
  &::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(270deg, #ff00cc, #3333ff, #00ffcc, #ff00cc);
    background-size: 600% 600%;
    animation: ${gradientBorder} 8s ease infinite;
    z-index: 0;
    border-radius: 16px;
  }

  & > * {
    position: relative;
    z-index: 1;
  }
`;

export const FormTitle = styled.h2`
  text-align: center;
  color: #ffffff;
  margin-bottom: 1.5rem;
`;

export const Input = styled.input`
  width: 100%;
  margin-bottom: 1rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  background: #2c2c2c;
  color: white;
  outline: none;
  padding: 10px 12px; 
  box-sizing: border-box; 
`;

export const GradientButton = styled.button`
  width: 100%;
  padding: 0.75rem;
  background: linear-gradient(90deg, #ff00cc, #3333ff);
  color: white;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s ease;
  margin-top: 0.5rem;

  &:hover {
    opacity: 0.9;
  }
`;

export const ToggleText = styled.p`
  text-align: center;
  color: #aaaaaa;
  margin-top: 1rem;
  cursor: pointer;

  span {
    color: #00ffff;
    text-decoration: underline;
  }
`;

export const CheckboxWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  margin-bottom: 1rem;

  input[type='checkbox'] {
    accent-color: #00ffff;
    width: 18px;
    height: 18px;
  }
`;

export const CheckboxLabel = styled.label`
  color: #cccccc;
`;

export const GoogleButton = styled.button`
  width: 100%;
  padding: 0.75rem;
  margin-top: 1rem;
  background: #ffffff;
  color: #000;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  cursor: pointer;

  &:hover {
    background: #f1f1f1;
  }
`;

export const PasswordWrapper = styled.div`
  position: relative;
`;

export const TogglePasswordIcon = styled.div`
  position: absolute;
  top: 50%;
  right: 1rem;
  transform: translateY(-50%);
  color: #888;
  cursor: pointer;

  &:hover {
    color: #fff;
  }
`;

export const ErrorText = styled.p`
  color: #ff4d4d;
  font-size: 0.9rem;
  margin-top: -0.5rem;
  margin-bottom: 0.8rem;
`;

export const AnimatedBorder = styled.div`
  position: relative;
  padding: 2px; /* Padding creates the animated border */
  border-radius: 1.5rem;
  background: linear-gradient(270deg, #ff00cc, #3333ff, #00ffcc);
  background-size: 600% 600%;
  animation: borderAnimation 6s ease infinite;
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.3);
  width: fit-content;   /* Ensure it wraps content */
  display: inline-block; /* Ensures width wraps children properly */

  @keyframes borderAnimation {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  /* Inner wrapper */
  > div {
    border-radius: 1.5rem;
    background-color: #1c1c1e;
    padding: 2rem;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
  }
`;
