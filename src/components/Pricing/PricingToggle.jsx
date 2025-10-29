import React from 'react';
import styled from 'styled-components';

const ToggleWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const ToggleButton = styled.button`
  padding: 0.6rem 1.2rem;
  border-radius: 20px;
  border: 2px solid #7b2ff7;
  background: ${({ active }) => (active ? '#7b2ff7' : 'transparent')};
  color: ${({ active }) => (active ? '#fff' : '#7b2ff7')};
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #7b2ff7;
    color: #fff;
  }
`;

const PricingToggle = ({ currency, setCurrency }) => {
  return (
    <ToggleWrapper>
      <ToggleButton
        active={currency === 'INR'}
        onClick={() => setCurrency('INR')}
      >
        ₹ INR
      </ToggleButton>
      <ToggleButton
        active={currency === 'USD'}
        onClick={() => setCurrency('USD')}
      >
        $ USD
      </ToggleButton>
    </ToggleWrapper>
  );
};

export default PricingToggle;
