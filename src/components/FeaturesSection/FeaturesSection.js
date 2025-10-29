import React from 'react'; 
import {
  SectionWrapper,
  SectionTitle,
  FeaturesGrid,
  FeatureCard,
  FeatureTitle,
  FeatureDescription,
  FeatureButton,
  ButtonGroup,
} from './FeaturesSection.styles';
import { motion } from 'framer-motion';
import { FaTools, FaRobot, FaFileAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const features = [
  {
    title: 'Resume Analyzer',
    description:
      'Upload your resume and job description to get instant feedback on ATS compatibility, keyword relevance, and formatting tips.',
    icon: <FaFileAlt size={40} style={{ marginBottom: '10px', color: '#7f5af0' }} />,
  },
  {
    title: 'Resume Builder',
    description:
      'Generate a job-tailored, professional resume in minutes. Choose templates, auto-fill content using AI, and export it easily.',
    icon: <FaTools size={40} style={{ marginBottom: '10px', color: '#7f5af0' }} />,
  },
  {
    title: 'Mock Interview',
    description:
      'Practice with AI-generated interview questions based on your resume and job description. Get real-time feedback and tips.',
    icon: <FaRobot size={40} style={{ marginBottom: '10px', color: '#7f5af0' }} />,
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0 },
};

const FeaturesSection = () => {
  const navigate = useNavigate();

  return (
    <SectionWrapper id="features">
      <SectionTitle>What JobMate AI Does</SectionTitle>

      <FeaturesGrid
        as={motion.div}
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {features.map((feature, index) => (
          <FeatureCard key={index} variants={cardVariants} as={motion.div}>
            {feature.icon}
            <FeatureTitle>{feature.title}</FeatureTitle>
            <FeatureDescription>{feature.description}</FeatureDescription>
            
            <ButtonGroup>
              {/* Try Free Button */}
              {feature.title === 'Resume Analyzer' ? (
                <FeatureButton onClick={() => navigate('/resume-analyzer')}>
                  Try Free
                </FeatureButton>
              ) : feature.title === 'Resume Builder' ? (
                <FeatureButton onClick={() => navigate('/resume-builder')}>
                  Try Free
                </FeatureButton>
              ) : feature.title === 'Mock Interview' ? (
                <FeatureButton onClick={() => navigate('/mockinterview-tool')}>
                  Try Free
                </FeatureButton>
              ) : null}

              {/* Explore Pricing Button (always present) */}
              <FeatureButton
                onClick={() =>
                  document
                    .getElementById('pricing')
                    .scrollIntoView({ behavior: 'smooth' })
                }
              >
                Explore Pricing
              </FeatureButton>
            </ButtonGroup>
          </FeatureCard>
        ))}
      </FeaturesGrid>
    </SectionWrapper>
  );
};

export default FeaturesSection;
