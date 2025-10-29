import React from 'react';
import styled from 'styled-components';

const CardWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  justify-items: center;
  margin-top: 2rem;
`;

const Card = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  max-width: 280px;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Title = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const FeatureList = styled.ul`
  text-align: left;
  padding-left: 0;
  list-style: none;
  margin-bottom: 1rem;
`;

const Feature = styled.li`
  margin-bottom: 0.5rem;
  color: #333;
  position: relative;
  padding-left: 1.4rem;

  &::before {
    content: "✔";
    position: absolute;
    left: 0;
    color: #7b2ff7;
    font-weight: bold;
  }
`;

const Price = styled.p`
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const Button = styled.button`
  padding: 0.6rem 1.2rem;
  background: #7b2ff7;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #5e20c9;
  }
`;

const PricingCard = ({ currency }) => {
  const plans = [
    {
      title: 'Resume Analyzer',
      features: [
        'AI-Powered Feedback',
        'ATS Scan Score',
        'Improvement Tips',
      ],
      priceINR: '₹250 / month or ₹1000 / year',
      priceUSD: '$3 / month or $12 / year',
    },
    {
      title: 'Resume Builder',
      features: [
        'Professional Templates',
        'Download PDF/Doc',
        'Guided Sections',
      ],
      priceINR: '₹250 / month or ₹1000 / year',
      priceUSD: '$3 / month or $12 / year',
    },
    {
      title: 'Voice Mock Interview',
      features: [
        'AI Voice Feedback',
        'Real-Time Scoring',
        'Practice Questions',
      ],
      priceINR: '₹400 / month or ₹1200 / year',
      priceUSD: '$5 / month or $15 / year',
    },
    {
      title: 'Combo Pack',
      features: [
        'All Features Included',
        'Priority Support',
        'Best Value for Money',
      ],
      priceINR: '₹600 / month or ₹2000 / year',
      priceUSD: '$7 / month or $24 / year',
    },
  ];

  return (
    <CardWrapper>
      {plans.map((plan, index) => (
        <Card key={index}>
          <Title>{plan.title}</Title>
          <FeatureList>
            {plan.features.map((feature, idx) => (
              <Feature key={idx}>{feature}</Feature>
            ))}
          </FeatureList>
          <Price>{currency === 'INR' ? plan.priceINR : plan.priceUSD}</Price>
          <Button>Get Started</Button>
        </Card>
      ))}
    </CardWrapper>
  );
};

export default PricingCard;
