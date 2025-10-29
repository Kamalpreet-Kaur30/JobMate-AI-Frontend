// src/routes/AppRoutes.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import AuthPage from '../components/Auth/AuthPage'; // ✅ Import AuthPage
import ResumeAnalyzer from '../pages/ResumeAnalyzer';
import AIResumeBuilder from '../components/AIResumeBuilder';
import MockInterviewTool from '../components/MockInterviewTool';
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<AuthPage mode="login" />} />   {/* ✅ Login Route */}
      <Route path="/signup" element={<AuthPage mode="signup" />} /> {/* ✅ Signup Route */}
      <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
      <Route path="/resume-builder" element={<AIResumeBuilder />} />
      <Route path="/mockinterview-tool" element={<MockInterviewTool />} />
    </Routes>
  );
};

export default AppRoutes;
