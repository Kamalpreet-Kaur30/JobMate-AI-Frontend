import styled from 'styled-components';
import { motion } from 'framer-motion';

export const SectionWrapper = styled.section`
  padding: 80px 20px;
  background: #0e0e0e;
  color: white;
  text-align: center;
`;

export const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 40px;
  background: linear-gradient(90deg, #00ffe0, #8a2be2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

export const FeaturesGrid = styled.div`
  display: flex;
  gap: 2rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

export const FeatureCard = styled(motion.div)`
  background: #111;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
  max-width: 320px;
  text-align: center;
  border: 1px solid #2b2b2b;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 20px #7f5af0aa;
    border-color: #7f5af0;
  }
`;


export const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 10px;
`;

export const FeatureDescription = styled.p`
  font-size: 1rem;
  line-height: 1.5;
  opacity: 0.85;
`;
export const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 16px;
`;
export const FeatureButton = styled.button`
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  background: linear-gradient(135deg, #7f5af0, #2cb67d);
  color: white;
  box-shadow: 0 0 10px rgba(127, 90, 240, 0.6);
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 15px rgba(127, 90, 240, 0.8);
  }

  &:active {
    transform: scale(0.98);
    box-shadow: 0 0 20px rgba(127, 90, 240, 1);
  }
`;
