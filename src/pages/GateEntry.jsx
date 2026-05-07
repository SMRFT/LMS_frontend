import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scan, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Activity,
  User,
  LogOut,
  Zap
} from 'lucide-react';
import DataTable, { Badge } from '../components/DataTable';
import { getGateLog, logGateEntry } from '../api/libraryApi';

const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
`;

const EntryControl = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  margin-bottom: 4rem;
  padding: 4rem 2rem;
  background: white;
  border-radius: 32px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.02);
`;

const InputWrapper = styled.div`
  width: 100%;
  max-width: 500px;
  position: relative;
  
  .icon-left {
    position: absolute;
    left: 1.5rem;
    top: 50%;
    transform: translateY(-50%);
    color: #1e40af;
    opacity: 0.5;
  }
  
  input {
    width: 100%;
    background: #f8fafc;
    border: 2px solid transparent;
    padding: 1.25rem 2rem 1.25rem 4rem;
    border-radius: 20px;
    color: #1e293b;
    font-size: 1.5rem;
    font-weight: 700;
    outline: none;
    transition: all 0.3s ease;
    text-align: center;
    letter-spacing: 0.1em;
    
    &:focus {
      border-color: #1e40af;
      background: white;
      box-shadow: 0 0 30px rgba(30, 64, 175, 0.08);
    }

    &::placeholder { 
      color: #94a3b8; 
      letter-spacing: normal; 
      font-size: 1.1rem; 
      font-weight: 500; 
      text-align: center;
    }
  }

  .status-indicator {
    position: absolute;
    right: 1.5rem;
    top: 50%;
    transform: translateY(-50%);
  }
`;

const TitleArea = styled.div`
  text-align: center;
  h1 { font-size: 2.25rem; font-weight: 800; color: #1e3a8a; margin-bottom: 0.5rem; letter-spacing: -0.02em; }
  p { color: #64748b; font-weight: 600; font-size: 1rem; }
`;

const FeedbackToast = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  border-radius: 14px;
  background: ${props => props.success ? '#f0fdf4' : '#fef2f2'};
  color: ${props => props.success ? '#15803d' : '#b91c1c'};
  font-weight: 700;
  font-size: 0.9rem;
  border: 1px solid ${props => props.success ? '#bcf0da' : '#fecaca'};
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding: 0 0.5rem;
  
  h2 { font-size: 1.25rem; font-weight: 700; color: #1e293b; display: flex; align-items: center; gap: 0.75rem; }
`;

const GateEntry = () => {
  const [regNo, setRegNo] = useState('');
  const [recentEntries, setRecentEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);

  const fetchEntries = async () => {
    try {
      const res = await getGateLog();
      setRecentEntries(Array.isArray(res.data) ? res.data : res.data.results || []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchEntries(); }, []);

  const handleKeyPress = async (e) => {
    if (e.key === 'Enter' && regNo) {
      try {
        await logGateEntry(regNo);
        setStatus({ success: true, message: `Access Registered: ${regNo}` });
        setRegNo('');
        fetchEntries();
        setTimeout(() => setStatus(null), 3000);
      } catch (err) {
        setStatus({ success: false, message: 'Invalid Registration ID' });
        setTimeout(() => setStatus(null), 3000);
      }
    }
  };

  const columns = [
    { 
      header: 'Member', 
      render: row => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1e40af' }}>
            <User size={16} />
          </div>
          <div>
            <div style={{ fontWeight: 700, color: '#1e293b' }}>{row.member_name || 'Visitor'}</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{row.reg_no}</div>
          </div>
        </div>
      )
    },
    { 
      header: 'Entry Time', 
      render: row => (
        <div style={{ color: '#1e293b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Clock size={14} opacity={0.5} />
          {new Date(row.in_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      )
    },
    { 
      header: 'Status', 
      render: row => <Badge type={row.out_time ? 'default' : 'success'}>{row.out_time ? 'Checked Out' : 'Currently Inside'}</Badge> 
    }
  ];

  return (
    <PageContainer>
      <EntryControl>
        <TitleArea>
          <h1>Gate Access</h1>
          <p>Scan ID or enter registry number to authorize entry</p>
        </TitleArea>

        <InputWrapper>
          <div className="icon-left"><Zap size={24} /></div>
          <input 
            type="text" 
            placeholder="Type ID & Press Enter" 
            value={regNo}
            onChange={(e) => setRegNo(e.target.value)}
            onKeyPress={handleKeyPress}
            autoFocus
          />
        </InputWrapper>

        <AnimatePresence>
          {status && (
            <FeedbackToast 
              success={status.success}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {status.success ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              {status.message}
            </FeedbackToast>
          )}
        </AnimatePresence>
      </EntryControl>

      <SectionHeader>
        <h2><Activity size={20} color="#1e40af" /> Live Attendance</h2>
        <div style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 600 }}>{recentEntries.length} Active Sessions</div>
      </SectionHeader>

      <div style={{ background: 'white', borderRadius: '24px', border: '1px solid rgba(0, 0, 0, 0.05)', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.02)' }}>
        <DataTable columns={columns} data={recentEntries} loading={loading} />
      </div>
    </PageContainer>
  );
};

export default GateEntry;
