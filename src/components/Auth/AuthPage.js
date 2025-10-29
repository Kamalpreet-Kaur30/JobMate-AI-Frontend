// AuthPage.js
import React, { useState, useEffect } from 'react';
import {
  AuthContainer,
  FormWrapper,
  FormTitle,
  Input,
  GradientButton,
  ToggleText,
  CheckboxWrapper,
  CheckboxLabel,
  GoogleButton,
  PasswordWrapper,
  TogglePasswordIcon,
  ErrorText,
   AnimatedBorder
} from './Auth.styles';

import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

const AuthPage = ({ mode = 'login' }) => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(mode === 'login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    rememberMe: false,
  });
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    setIsLogin(mode === 'login');
  }, [mode]);

  const toggleForm = () => {
    if (isLogin) {
      navigate('/signup');
    } else {
      navigate('/login');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLogin && formData.password !== formData.confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }
    setPasswordError('');
    console.log('Form submitted:', formData);
  };

  const handleGoogleLogin = () => {
    alert('Google login not yet connected!');
  };

  return (
    <AuthContainer>
      <AnimatedBorder>
        <FormWrapper
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
          <FormTitle>{isLogin ? 'Login' : 'Sign Up'}</FormTitle>

          <AnimatePresence mode="wait">
            {isLogin ? (
              <motion.form
                key="login"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <Input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
                <PasswordWrapper>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <TogglePasswordIcon onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </TogglePasswordIcon>
                </PasswordWrapper>
                <CheckboxWrapper>
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                  <CheckboxLabel>Remember Me</CheckboxLabel>
                </CheckboxWrapper>
                <GradientButton type="submit">Login</GradientButton>
                <GoogleButton type="button" onClick={handleGoogleLogin}>
                  <FcGoogle /> Login with Google
                </GoogleButton>
                <ToggleText onClick={toggleForm}>
                  Don’t have an account? <span>Sign up here</span>
                </ToggleText>
              </motion.form>
            ) : (
              <motion.form
                key="signup"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.4 }}
              >
                <Input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                />
                <Input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
                <PasswordWrapper>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <TogglePasswordIcon onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </TogglePasswordIcon>
                </PasswordWrapper>
                <PasswordWrapper>
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                  <TogglePasswordIcon onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </TogglePasswordIcon>
                </PasswordWrapper>
                {passwordError && <ErrorText>{passwordError}</ErrorText>}
                <GradientButton type="submit">Sign Up</GradientButton>
                <GoogleButton type="button" onClick={handleGoogleLogin}>
                  <FcGoogle /> Sign Up with Google
                </GoogleButton>
                <ToggleText onClick={toggleForm}>
                  Already have an account? <span>Login here</span>
                </ToggleText>
              </motion.form>
            )}
          </AnimatePresence>
        </FormWrapper>
      </AnimatedBorder>
    </AuthContainer>
  );
};

export default AuthPage;
