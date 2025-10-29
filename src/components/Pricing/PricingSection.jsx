import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import PricingCard from './PricingCard';
import PricingToggle from './PricingToggle';


const gradientBg = `linear-gradient(135deg, #f0f4ff, #e8eafc, #f9f3ff)`;

const typing = keyframes`
  from { width: 0 }
  to { width: 100% }
`;

const blink = keyframes`
  50% { border-color: transparent }
`;

const SectionWrapper = styled.section`
  padding: 4rem 2rem;
  background: ${gradientBg};
  text-align: center;
`;

const GradientHeading = styled.h2`
  font-size: 2.8rem;
  font-weight: 700;
  background: linear-gradient(90deg, #7b2ff7, #f107a3, #00c6ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
  white-space: nowrap;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;

`;

const SubText = styled.p`
  font-size: 1.1rem;
  color: #555;
  margin-top: 1rem;
  margin-bottom: 3rem;
`;

const PricingSection = () => {
  const [currency, setCurrency] = useState('INR');

  return (
    <SectionWrapper>
      <GradientHeading>Choose Your Plan</GradientHeading>
      <SubText>Start with a 7-day free trial. Cancel anytime.</SubText>
      <PricingToggle currency={currency} setCurrency={setCurrency} />
      <PricingCard currency={currency} />
    </SectionWrapper>
  );
};

export default PricingSection;
