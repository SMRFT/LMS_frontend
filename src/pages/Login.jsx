import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { User, Lock, Eye, EyeOff, Loader2, MapPin, Phone, Globe, Library } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import bgImage from '../assets/library_bg.png';

const Container = styled.div`
  height: 100vh;
  display: flex;
  overflow: hidden;
  background: white;
  font-family: 'Inter', sans-serif;
`;

const DetailsSide = styled.div`
  flex: 1.2;
  position: relative;
  background: url(${bgImage}) no-repeat center center;
  background-size: cover;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 3rem;
  color: white;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(30, 58, 138, 0.9) 0%, rgba(30, 58, 138, 0.6) 100%);
    z-index: 1;
  }

  & > * {
    position: relative;
    z-index: 2;
  }
`;

const LoginSide = styled.div`
  flex: 0.8;
  display: flex;
  flex-direction: column;
  padding: 3rem;
  background: white;
  justify-content: center;
  position: relative;
`;

const CollegeInfo = styled.div`
  .logo-box {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
    
    .icon {
      width: 50px;
      height: 50px;
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    h1 {
      font-size: 1.5rem;
      font-weight: 800;
      letter-spacing: -0.02em;
    }
  }

  .welcome-text {
    max-width: 500px;
    h2 {
      font-size: 3.5rem;
      font-weight: 900;
      margin-bottom: 1.5rem;
      line-height: 1.1;
      font-family: 'Outfit', sans-serif;
    }
    p {
      font-size: 1.1rem;
      opacity: 0.9;
      line-height: 1.6;
      font-weight: 500;
    }
  }
`;

const ContactInfo = styled.div`
  display: flex;
  gap: 2rem;
  
  .item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 0.9rem;
    font-weight: 600;
    opacity: 0.8;
    
    svg { color: #3b82f6; }
  }
`;

const LoginFormWrapper = styled.div`
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
`;

const FormHeader = styled.div`
  margin-bottom: 2.5rem;
  h3 {
    font-size: 2rem;
    font-weight: 800;
    color: #1e3a8a;
    margin-bottom: 0.5rem;
  }
  p {
    color: #64748b;
    font-weight: 600;
  }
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

    svg {
      position: absolute;
      left: 1rem;
      color: #94a3b8;
    }

    input {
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

    .toggle-password {
      position: absolute;
      right: 1rem;
      background: none;
      border: none;
      cursor: pointer;
      color: #94a3b8;
      display: flex;
      align-items: center;
    }
  }
`;

const LoginButton = styled(motion.button)`
  background: #1e40af;
  color: white;
  border: none;
  padding: 1.1rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 800;
  cursor: pointer;
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  box-shadow: 0 10px 25px rgba(30, 64, 175, 0.25);

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  background: #fef2f2;
  color: #ef4444;
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  border: 1px solid #fee2e2;
`;

const Branding = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 3rem;
  right: 3rem;
  display: flex;
  justify-content: space-between;
  color: #94a3b8;
  font-size: 0.8rem;
  font-weight: 600;
`;

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    const result = await login(username, password);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <Container>
      <DetailsSide>
        <CollegeInfo>
          <div className="logo-box">
            <div className="icon">
              <Library size={28} />
            </div>
            <h1>SHANMUGA NURSING COLLEGE</h1>
          </div>
          
          <motion.div 
            className="welcome-text"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2>SHINOVA LMS</h2>
            <p>
              Welcome to our state-of-the-art Library Management System. 
              Access thousands of books, journals, and digital resources 
              tailored for nursing excellence and academic success.
            </p>
          </motion.div>
        </CollegeInfo>

        <ContactInfo>
          <div className="item"><MapPin size={16} /> Salem-636007</div>
          <div className="item"><Phone size={16} /> +91 9198922378</div>
          <div className="item"><Globe size={16} /> www.shinova.in</div>
        </ContactInfo>
      </DetailsSide>

      <LoginSide>
        <LoginFormWrapper>
          <FormHeader>
            <h3>Sign In</h3>
            <p>Enter your credentials to access your account</p>
          </FormHeader>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <Form onSubmit={handleLogin}>
            <InputGroup>
              <label>Username / ID</label>
              <div className="input-wrapper">
                <User size={18} />
                <input 
                  type="text" 
                  placeholder="Enter your registration ID" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </InputGroup>

            <InputGroup>
              <label>Password</label>
              <div className="input-wrapper">
                <Lock size={18} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button 
                  type="button" 
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </InputGroup>

            <LoginButton 
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'LOG IN TO SYSTEM'}
            </LoginButton>
          </Form>

          <p style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>
            First time here? <a href="#" style={{ color: '#1e40af', textDecoration: 'none', fontWeight: 700 }}>Request Access</a>
          </p>
        </LoginFormWrapper>

        <Branding>
          <span>© 2024 SNC Library</span>
          <span>Powered by Shinova.in</span>
        </Branding>
      </LoginSide>
    </Container>
  );
};

export default Login;
