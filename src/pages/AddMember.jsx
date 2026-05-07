import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  UserPlus, 
  Hash, 
  User, 
  Mail, 
  Building, 
  Briefcase,
  Calendar,
  Users as UsersIcon,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { getDepartments, getMemberTypes, createMember } from '../api/libraryApi';

const PageContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding-bottom: 4rem;
`;

const PageHeader = styled.div`
  margin-bottom: 3rem;
`;

const HeaderTitle = styled.div`
  h1 { 
    font-size: 2.25rem; 
    font-weight: 800; 
    color: #1e3a8a; 
    margin-bottom: 0.5rem; 
    letter-spacing: -0.04em;
  }
  p { color: #64748b; font-size: 1.05rem; font-weight: 600; }
`;

const FormGrid = styled.form`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  background: white;
  padding: 3rem;
  border-radius: 32px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 2rem;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  label {
    font-size: 0.9rem;
    font-weight: 700;
    color: #475569;
    margin-left: 0.25rem;
  }

  .input-wrapper {
    position: relative;
    display: flex;
    align-items: center;

    svg {
      position: absolute;
      left: 1.25rem;
      color: #64748b;
    }

    input, select {
      width: 100%;
      background: #f8fafc;
      border: 1px solid rgba(0, 0, 0, 0.1);
      padding: 1rem 1rem 1rem 3rem;
      border-radius: 16px;
      color: #1e293b;
      font-size: 1rem;
      transition: all 0.3s ease;
      outline: none;

      &:focus {
        border-color: #1e40af;
        background: white;
        box-shadow: 0 0 0 4px rgba(30, 64, 175, 0.05);
      }

      &::placeholder {
        color: #94a3b8;
      }
    }
    
    select {
      appearance: none;
      cursor: pointer;
    }
  }
`;

const SubmitButton = styled(motion.button)`
  grid-column: 1 / -1;
  background: #1e40af;
  color: white;
  border: none;
  padding: 1.25rem;
  border-radius: 18px;
  font-weight: 800;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  box-shadow: 0 10px 25px -5px rgba(13, 148, 136, 0.4);
  margin-top: 1rem;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const FeedbackMessage = styled(motion.div)`
  grid-column: 1 / -1;
  padding: 1.25rem;
  border-radius: 18px;
  display: flex;
  align-items: center;
  gap: 1rem;
  font-weight: 600;
  background: ${props => props.success ? 'rgba(45, 212, 191, 0.1)' : 'rgba(244, 63, 94, 0.1)'};
  color: ${props => props.success ? '#2dd4bf' : '#f43f5e'};
  border: 1px solid ${props => props.success ? 'rgba(45, 212, 191, 0.2)' : 'rgba(244, 63, 94, 0.2)'};
`;

const AddMember = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    reg_no: '',
    email: '',
    department: '',
    member_type: '',
    academic_year: ''
  });

  const [departments, setDepartments] = useState([]);
  const [memberTypes, setMemberTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [depRes, typeRes] = await Promise.all([
          getDepartments(),
          getMemberTypes()
        ]);
        setDepartments(depRes.data);
        setMemberTypes(typeRes.data);
      } catch (err) { console.error(err); }
    };
    fetchMetadata();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const payload = {
        ...formData
      };
      
      await createMember(payload);
      
      setStatus({ success: true, message: `Member ${formData.first_name} registered successfully!` });
      setFormData({
        first_name: '',
        last_name: '',
        reg_no: '',
        email: '',
        department: '',
        member_type: '',
        academic_year: ''
      });
    } catch (err) {
      console.error(err);
      setStatus({ success: false, message: `Failed to register member. Registration number might already exist.` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer>
      <PageHeader>
        <HeaderTitle>
          <h1>Member Registration</h1>
          <p>Onboard a new student or staff member to the library system.</p>
        </HeaderTitle>
      </PageHeader>

      <FormGrid onSubmit={handleSubmit}>
        <Field>
          <label>First Name</label>
          <div className="input-wrapper">
            <User size={18} />
            <input 
              name="first_name" 
              value={formData.first_name} 
              onChange={handleChange} 
              placeholder="e.g. John" 
              required 
            />
          </div>
        </Field>

        <Field>
          <label>Last Name</label>
          <div className="input-wrapper">
            <User size={18} />
            <input 
              name="last_name" 
              value={formData.last_name} 
              onChange={handleChange} 
              placeholder="e.g. Doe" 
            />
          </div>
        </Field>

        <Field>
          <label>Registry ID / Roll No</label>
          <div className="input-wrapper">
            <Hash size={18} />
            <input 
              name="reg_no" 
              value={formData.reg_no} 
              onChange={handleChange} 
              placeholder="e.g. CS2023001" 
              required 
            />
          </div>
        </Field>

        <Field>
          <label>Email Address</label>
          <div className="input-wrapper">
            <Mail size={18} />
            <input 
              type="email"
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              placeholder="john.doe@college.edu" 
              required 
            />
          </div>
        </Field>

        <Field>
          <label>Department</label>
          <div className="input-wrapper">
            <Building size={18} />
            <select name="department" value={formData.department} onChange={handleChange} required>
              <option value="">Select Department</option>
              {departments.map(d => <option key={d._id} value={d.name}>{d.name}</option>)}
            </select>
          </div>
        </Field>

        <Field>
          <label>Member Type</label>
          <div className="input-wrapper">
            <UsersIcon size={18} />
            <select name="member_type" value={formData.member_type} onChange={handleChange} required>
              <option value="">Select Type</option>
              {memberTypes.map(t => <option key={t._id} value={t.name}>{t.name}</option>)}
            </select>
          </div>
        </Field>


        <Field>
          <label>Academic Year</label>
          <div className="input-wrapper">
            <Calendar size={18} />
            <input 
              name="academic_year" 
              value={formData.academic_year} 
              onChange={handleChange} 
              placeholder="e.g. 2023-2024" 
            />
          </div>
        </Field>

        {status && (
          <FeedbackMessage success={status.success} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            {status.success ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            {status.message}
          </FeedbackMessage>
        )}

        <SubmitButton 
          type="submit" 
          disabled={loading}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <UserPlus size={22} />
          {loading ? 'Registering...' : 'Register Member'}
        </SubmitButton>
      </FormGrid>
    </PageContainer>
  );
};

export default AddMember;
