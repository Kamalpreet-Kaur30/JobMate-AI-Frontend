import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus } from 'react-icons/fa';

const faqData = [
  {
    question: 'What is JobMate AI?',
    answer:
      'JobMate AI helps you analyze, build, and tailor your resume using AI for specific job roles.',
  },
  {
    question: 'How does Resume Analyzer work?',
    answer:
      'Upload your resume and job description to get an AI-generated match score and improvement suggestions.',
  },
  {
    question: 'Can I try JobMate for free?',
    answer:
      'Yes! We offer a free trial with basic resume analysis and suggestions.',
  },
  {
    question: 'What are the subscription plans?',
    answer:
      'We offer monthly and annual plans with access to mock interviews, resume builder, AI chat assistant, and more.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer:
      'Yes, you can cancel anytime from your dashboard. No hidden charges.',
  },
  {
    question: 'Do you support voice mock interviews?',
    answer:
      'Yes, you can practice both voice and chat-based mock interviews with our AI Assistant.',
  },
  {
    question: 'Will I get personalized feedback on my resume?',
    answer:
      'Yes! Our Resume Analyzer gives detailed and personalized suggestions to improve your resume for any job.',
  },
  {
    question: 'Do I need to upload my resume every time?',
    answer:
      'No. Once uploaded, your resume is saved securely for future analysis and editing.',
  },
  {
    question: 'Is my data safe and secure?',
    answer:
      'Absolutely! Your resume and personal data are stored securely and are never shared.',
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <FAQContainer id="faq">
      <Heading>Frequently Asked Questions</Heading>
      {faqData.map((faq, index) => (
        <Card key={index}>
          <Question onClick={() => toggleFAQ(index)}>
            <span>{faq.question}</span>
            {openIndex === index ? <FaMinus /> : <FaPlus />}
          </Question>
          <AnimatePresence>
            {openIndex === index && (
              <AnswerWrapper
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Answer>{faq.answer}</Answer>
              </AnswerWrapper>
            )}
          </AnimatePresence>
        </Card>
      ))}
    </FAQContainer>
  );
};

export default FAQSection;

const FAQContainer = styled.div`
  max-width: 800px;
  margin: 60px auto;
  padding: 60px 20px;
  border-radius: 16px;
  background: linear-gradient(to bottom, #f5f7fa, #e4ecf3);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.05);
`;

const Heading = styled.h2`
  text-align: center;
  font-size: 32px;
  margin-bottom: 40px;
  font-weight: 700;
  color: #2c3e50;
`;

const Card = styled.div`
  background: #ffffff;
  border-radius: 14px;
  margin-bottom: 20px;
  padding: 20px;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.01);
  }
`;

const Question = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #2d2d2d;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
`;

const AnswerWrapper = styled(motion.div)`
  overflow: hidden;
  padding-top: 10px;
`;

const Answer = styled.p`
  font-size: 16px;
  color: #555;
  line-height: 1.6;
`;
