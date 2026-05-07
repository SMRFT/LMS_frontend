import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserPlus, 
  Search, 
  Filter,
  MoreVertical,
  Mail,
  Phone,
  Wallet,
  RefreshCw,
  Download,
  Users as UsersIcon,
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';
import DataTable, { Badge } from '../components/DataTable';
import { getMembers } from '../api/libraryApi';

const PageContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
  }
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

const Actions = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const IconButton = styled(motion.button)`
  background: #f1f5f9;
  border: 1px solid rgba(0, 0, 0, 0.05);
  color: #64748b;
  padding: 0.75rem;
  border-radius: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: #1e40af;
    border-color: rgba(30, 64, 175, 0.2);
    background: #e2e8f0;
  }
`;

const PrimaryButton = styled(motion.button)`
  background: ${({ theme }) => theme.colors.gradients.primary};
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 14px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(13, 148, 136, 0.3);
  font-size: 0.95rem;

  &:hover {
    box-shadow: 0 8px 20px rgba(13, 148, 136, 0.4);
    transform: translateY(-1px);
  }
`;

const SearchRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  gap: 1.5rem;

  @media (max-width: 1024px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const SearchInputWrapper = styled.div`
  position: relative;
  flex: 1;
  max-width: 600px;
  
  input {
    width: 100%;
    background: white;
    border: 1px solid rgba(0, 0, 0, 0.1);
    padding: 0.8rem 1rem 0.8rem 3rem;
    border-radius: 16px;
    color: #1e293b;
    outline: none;
    font-size: 1rem;
    transition: all 0.3s ease;
    
    &:focus {
      border-color: #1e40af;
      box-shadow: 0 0 15px rgba(30, 64, 175, 0.1);
      background: white;
    }

    &::placeholder { color: #94a3b8; }
  }
  
  svg {
    position: absolute;
    left: 1.25rem;
    top: 50%;
    transform: translateY(-50%);
    color: #64748b;
  }
`;

const MemberCard = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;
  
  .avatar {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: ${({ theme }) => theme.colors.gradients.primary};
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    color: white;
    font-size: 1.1rem;
    box-shadow: 0 4px 10px rgba(13, 148, 136, 0.2);
  }
  
  .info {
    .name { font-weight: 600; color: #1e293b; font-size: 1rem; }
    .type { font-size: 0.8rem; color: #64748b; margin-top: 2px; }
  }
`;


const ContactInfo = styled.div`
  display: flex;
  gap: 0.75rem;
  
  .icon-wrapper {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: #f1f5f9;
    border: 1px solid rgba(0, 0, 0, 0.05);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #64748b;
    transition: all 0.2s ease;

    &:hover {
      color: #1e40af;
      background: #e2e8f0;
      border-color: rgba(30, 64, 175, 0.1);
    }
  }
`;

const Members = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMembers = async () => {
    try {
      const res = await getMembers();
      setUsers(res.data.results || res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchMembers(); }, []);

  const columns = [
    { 
      header: 'Member Identity', 
      render: row => (
        <MemberCard>
          <div className="avatar">{row.full_name?.charAt(0) || 'M'}</div>
          <div className="info">
            <div className="name">{row.full_name || 'Anonymous Member'}</div>
            <div className="type">{row.member_type_name || 'General Member'}</div>
          </div>
        </MemberCard>
      )
    },
    { header: 'Registry ID', render: row => <code style={{ color: '#94a3b8' }}>{row.reg_no}</code> },
    { header: 'Department', render: row => <Badge type="default">{row.department_name}</Badge> },
    { 
      header: 'Communication', 
      render: row => (
        <ContactInfo>
          <div className="icon-wrapper"><Phone size={14} /></div>
          <div className="icon-wrapper"><Mail size={14} /></div>
        </ContactInfo>
      )
    },

    {
      header: 'Access Level',
      render: row => (
        <Badge type={row.is_active ? 'success' : 'error'}>
          {row.is_active ? <ShieldCheck size={12} style={{ marginRight: 4 }} /> : <ShieldAlert size={12} style={{ marginRight: 4 }} />}
          {row.is_active ? 'Authorized' : 'Suspended'}
        </Badge>
      )
    },
    {
      header: '',
      render: row => (
        <IconButton whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} style={{ padding: '0.4rem', borderRadius: '10px' }}>
          <MoreVertical size={16} />
        </IconButton>
      )
    }
  ];

  return (
    <PageContainer>
      <PageHeader>
        <HeaderTitle>
          <h1>Community Directory</h1>
          <p>Overseeing {users.length} registered members in the library network.</p>
        </HeaderTitle>
        <Actions>
          <IconButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={fetchMembers}>
            <RefreshCw size={20} />
          </IconButton>
          <IconButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Download size={20} />
          </IconButton>
          <PrimaryButton whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => navigate('/add-member')}>
            <UserPlus size={20} /> Add Member
          </PrimaryButton>
        </Actions>
      </PageHeader>

      <SearchRow>
        <SearchInputWrapper>
          <Search size={20} />
          <input type="text" placeholder="Lookup members by name, ID, or specialized department..." />
        </SearchInputWrapper>
        <IconButton style={{ padding: '0.75rem 1.25rem', borderRadius: '16px', gap: '0.5rem' }}>
          <Filter size={18} /> Advanced Filter
        </IconButton>
      </SearchRow>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ 
          background: 'white', 
          borderRadius: '32px', 
          border: '1px solid rgba(0,0,0,0.05)', 
          overflow: 'hidden',
          padding: '1rem 0',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}
      >
        <DataTable columns={columns} data={users} loading={loading} />
      </motion.div>
    </PageContainer>
  );
};

export default Members;
