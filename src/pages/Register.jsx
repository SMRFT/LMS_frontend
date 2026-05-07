import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { User, Lock, Mail, CreditCard, BookOpen, GraduationCap, Calendar, Loader2, Library, ChevronLeft } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { registerStaff } from '../api/libraryApi';
import bgImage from '../assets/library_bg.png';

const Container = styled.div`
  height: 100vh;
  display: flex;
  overflow: hidden;
  background: white;
`;

const DetailsSide = styled.div`
  flex: 1;
  position: relative;
  background: url(${bgImage}) no-repeat center center;
  background-size: cover;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 4rem;
  color: white;

  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(135deg, rgba(30, 58, 138, 0.95) 0%, rgba(30, 58, 138, 0.7) 100%);
    z-index: 1;
  }

  & > * { position: relative; z-index: 2; }
`;

const FormSide = styled.div`
  flex: 1.2;
  display: flex;
  flex-direction: column;
  padding: 3rem 5rem;
  background: white;
  overflow-y: auto;
  position: relative;
  
  &::-webkit-scrollbar { width: 6px; }
  &::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
`;

const WelcomeText = styled.div`
  max-width: 500px;
  h1 {
    font-size: 3.5rem;
    font-weight: 900;
    margin-bottom: 1.5rem;
    line-height: 1.1;
  }
  p {
    font-size: 1.2rem;
    opacity: 0.9;
    line-height: 1.6;
  }
`;

const FormWrapper = styled.div`
  width: 100%;
  max-width: 600px;
`;

const FormHeader = styled.div`
  margin-bottom: 2.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .titles {
    h3 { font-size: 2rem; font-weight: 800; color: #1e3a8a; margin-bottom: 0.5rem; }
    p { color: #64748b; font-weight: 600; }
  }

  .back-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #64748b;
    text-decoration: none;
    font-weight: 700;
    font-size: 0.9rem;
    &:hover { color: #1e40af; }
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  label {
    font-size: 0.85rem;
    font-weight: 700;
    color: #1e293b;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .input-wrapper {
    position: relative;
    display: flex;
    align-items: center;

    svg { position: absolute; left: 1rem; color: #94a3b8; }

    input, select {
      width: 100%;
      padding: 0.85rem 1rem 0.85rem 3rem;
      border-radius: 12px;
      border: 2px solid #f1f5f9;
      background: #f8fafc;
      outline: none;
      font-size: 1rem;
      transition: all 0.3s ease;

      &:focus {
        border-color: #1e40af;
        background: white;
        box-shadow: 0 0 0 4px rgba(30, 64, 175, 0.1);
      }
    }
    
    select { appearance: none; cursor: pointer; }
  }
`;

const RegisterButton = styled(motion.button)`
  background: #1e40af;
  color: white;
  border: none;
  padding: 1.1rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 800;
  cursor: pointer;
  margin-top: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  box-shadow: 0 10px 25px rgba(30, 64, 175, 0.25);

  &:disabled { opacity: 0.7; cursor: not-allowed; }
`;

const SuccessMessage = styled.div`
  background: #ecfdf5;
  color: #059669;
  padding: 1rem;
  border-radius: 12px;
  text-align: center;
  font-weight: 700;
  margin-bottom: 2rem;
`;

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    reg_no: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Basic setup if needed
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await registerStaff(formData);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <DetailsSide>
        <WelcomeText>
          <h1>Join Our Community</h1>
          <p>Create an account to borrow books, track your reading history, and explore our vast collection of nursing resources.</p>
        </WelcomeText>
      </DetailsSide>

      <FormSide>
        <FormWrapper>
          <FormHeader>
            <div className="titles">
              <h3>Register</h3>
              <p>Sign up as a new library member</p>
            </div>
            <Link to="/login" className="back-btn">
              <ChevronLeft size={18} /> Back to Login
            </Link>
          </FormHeader>

          {success && <SuccessMessage>Registration successful! Redirecting to login...</SuccessMessage>}
          {error && <div style={{ color: '#ef4444', marginBottom: '1.5rem', fontWeight: 600 }}>{error}</div>}

          <Form onSubmit={handleSubmit}>
            <Grid>
              <InputGroup>
                <label>First Name</label>
                <div className="input-wrapper">
                  <User size={18} />
                  <input name="first_name" onChange={handleChange} required placeholder="John" />
                </div>
              </InputGroup>
              <InputGroup>
                <label>Last Name</label>
                <div className="input-wrapper">
                  <User size={18} />
                  <input name="last_name" onChange={handleChange} required placeholder="Doe" />
                </div>
              </InputGroup>
              <InputGroup>
                <label>Registration ID (Username)</label>
                <div className="input-wrapper">
                  <CreditCard size={18} />
                  <input name="username" onChange={handleChange} required placeholder="SNC-2024-001" />
                </div>
              </InputGroup>
              <InputGroup>
                <label>Email Address</label>
                <div className="input-wrapper">
                  <Mail size={18} />
                  <input type="email" name="email" onChange={handleChange} required placeholder="john@example.com" />
                </div>
              </InputGroup>
              <InputGroup>
                <label>Password</label>
                <div className="input-wrapper">
                  <Lock size={18} />
                  <input type="password" name="password" onChange={handleChange} required placeholder="••••••••" />
                </div>
              </InputGroup>
            </Grid>

            <RegisterButton 
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'CREATE ACCOUNT'}
            </RegisterButton>
          </Form>
        </FormWrapper>
      </FormSide>
    </Container>
  );
};

export default Register;
