import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeftRight, 
  Plus, 
  History,
  Calendar,
  User,
  Hash,
  Activity,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Search
} from 'lucide-react';
import DataTable, { Badge } from '../components/DataTable';
import { getCirculation, getCirculationDetails, issueItem, returnItem, getCirculationStats } from '../api/libraryApi';

const PageContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0.5rem;
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  
  h1 { font-size: 1.75rem; font-weight: 800; color: #1e3a8a; letter-spacing: -0.03em; }
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 1.5rem;
  align-items: start;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
  }
`;

const FormSection = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);
`;

const LedgerSection = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ModeToggle = styled.div`
  display: flex;
  background: #f1f5f9;
  padding: 0.25rem;
  border-radius: 12px;
  margin-bottom: 1.5rem;
`;

const ToggleBtn = styled.button`
  flex: 1;
  padding: 0.5rem;
  border-radius: 10px;
  border: none;
  background: ${props => props.active ? 'white' : 'transparent'};
  color: ${props => props.active ? '#1e40af' : '#64748b'};
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  box-shadow: ${props => props.active ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'};
  transition: all 0.2s ease;
`;

const StatsStrip = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
  margin-bottom: 1.5rem;
`;

const MiniStat = styled.div`
  background: #f8fafc;
  padding: 0.75rem;
  border-radius: 14px;
  text-align: center;
  .label { font-size: 0.65rem; color: #94a3b8; font-weight: 700; text-transform: uppercase; }
  .value { font-size: 1.1rem; font-weight: 800; color: #1e293b; }
`;

const CompactField = styled.div`
  margin-bottom: 1rem;
  label { font-size: 0.75rem; font-weight: 700; color: #64748b; margin-bottom: 0.4rem; display: block; }
  
  .input-box {
    position: relative;
    input {
      width: 100%;
      background: #f8fafc;
      border: 1px solid rgba(0, 0, 0, 0.05);
      padding: 0.6rem 0.6rem 0.6rem 2.5rem;
      border-radius: 12px;
      font-size: 0.9rem;
      outline: none;
      &:focus { border-color: #1e40af; background: white; }
    }
    svg { position: absolute; left: 0.8rem; top: 50%; transform: translateY(-50%); color: #94a3b8; }
  }
`;

const PreviewBox = styled.div`
  margin-top: 0.5rem;
  padding: 0.6rem;
  background: #f0fdfa;
  border-radius: 10px;
  font-size: 0.8rem;
  .name { font-weight: 700; color: #0d9488; }
  .meta { color: #64748b; }
`;

const ActionBtn = styled(motion.button)`
  width: 100%;
  background: #1e40af;
  color: white;
  border: none;
  padding: 0.8rem;
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 0.5rem;
`;

const Circulation = () => {
  const [activeMode, setActiveMode] = useState('issue');
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ books_out: 0, books_in: 0, non_books_out: 0, non_books_in: 0 });
  
  const [borrowerId, setBorrowerId] = useState('');
  const [bookId, setBookId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [details, setDetails] = useState({ member: null, item: null });

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const res = await getCirculation();
      setTransactions(res.data.results || res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const fetchStats = async () => {
    try {
      const res = await getCirculationStats();
      setStats(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { 
    fetchTransactions();
    fetchStats();
  }, []);

  useEffect(() => {
    const fetchDetails = async () => {
      if (borrowerId.length >= 3 || bookId.length >= 3) {
        try {
          const res = await getCirculationDetails({ 
            reg_no: borrowerId || undefined, 
            accession_no: bookId || undefined 
          });
          setDetails(prev => ({
            member: borrowerId ? res.data.member : prev.member,
            item: bookId ? res.data.item : prev.item
          }));
        } catch (err) { console.error(err); }
      }
    };
    const timer = setTimeout(fetchDetails, 500);
    return () => clearTimeout(timer);
  }, [borrowerId, bookId]);

  const handleSubmit = async () => {
    try {
      if (activeMode === 'issue') {
        if (!details.member || !details.item) return alert('Please provide valid IDs');
        await issueItem({
          user: details.member._id,
          item_id: bookId,
          item_type: details.item.item_type || 'BOOK',
          due_date: dueDate,
          quantity: quantity
        });
      } else {
        await returnItem({
          item_id: bookId,
          item_type: details.item?.item_type || 'BOOK',
          return_date: dueDate || undefined
        });
      }
      
      setBorrowerId('');
      setBookId('');
      setDueDate('');
      setDetails({ member: null, item: null });
      fetchTransactions();
      fetchStats();
      alert(`Success: Item ${activeMode === 'issue' ? 'issued' : 'returned'}`);
    } catch (err) { 
      alert(err.response?.data?.error || 'Operation failed');
    }
  };

  const columns = [
    { header: 'Asset', render: row => <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{row.item_title}</div> },
    { 
      header: 'Member', 
      render: row => (
        <div style={{ fontSize: '0.85rem' }}>
          <div style={{ fontWeight: 600 }}>{row.member_name}</div>
          <div style={{ color: '#94a3b8', fontSize: '0.75rem' }}>{row.member_reg_no}</div>
        </div>
      ) 
    },
    { header: 'Status', render: row => <Badge type={row.type === 'ISSUE' ? 'warning' : 'success'}>{row.type}</Badge> },
    { header: 'Date', render: row => <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{new Date(row.date).toLocaleDateString()}</div> }
  ];

  return (
    <PageContainer>
      <TopBar>
        <h1>Circulation Control</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <IconButton onClick={fetchTransactions}><RefreshCw size={18} /></IconButton>
        </div>
      </TopBar>

      <StatsStrip>
        <MiniStat><div className="label">Books Out</div><div className="value">{stats.books_out}</div></MiniStat>
        <MiniStat><div className="label">Books In</div><div className="value">{stats.books_in}</div></MiniStat>
        <MiniStat><div className="label">Non-Books Out</div><div className="value">{stats.non_books_out}</div></MiniStat>
        <MiniStat><div className="label">Non-Books In</div><div className="value">{stats.non_books_in}</div></MiniStat>
      </StatsStrip>

      <MainGrid>
        <FormSection>
          <ModeToggle>
            <ToggleBtn active={activeMode === 'issue'} onClick={() => setActiveMode('issue')}>Loan Asset</ToggleBtn>
            <ToggleBtn active={activeMode === 'return'} onClick={() => setActiveMode('return')}>Receive Return</ToggleBtn>
          </ModeToggle>

          <CompactField>
            <label>Borrower Identity</label>
            <div className="input-box">
              <User size={16} />
              <input type="text" placeholder="Member ID..." value={borrowerId} onChange={(e) => setBorrowerId(e.target.value)} />
            </div>
            {details.member && (
              <PreviewBox>
                <div className="name">{details.member.full_name}</div>
                <div className="meta">{details.member.member_type_name}</div>
              </PreviewBox>
            )}
          </CompactField>

          <CompactField>
            <label>Asset Accession</label>
            <div className="input-box">
              <Hash size={16} />
              <input type="text" placeholder="Accession ID..." value={bookId} onChange={(e) => setBookId(e.target.value)} />
            </div>
            {details.item && (
              <PreviewBox>
                <div className="name">{details.item.title}</div>
                <div className="meta">{details.item.item_type} | {details.item.is_available ? 'In Stock' : 'Issued'}</div>
              </PreviewBox>
            )}
          </CompactField>

          <CompactField>
            <label>{activeMode === 'issue' ? 'Due Date' : 'Return Date'}</label>
            <div className="input-box">
              <Calendar size={16} />
              <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            </div>
          </CompactField>

          {activeMode === 'issue' && (
            <CompactField>
              <label>Quantity</label>
              <div className="input-box">
                <Hash size={16} />
                <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} min="1" />
              </div>
            </CompactField>
          )}

          <ActionBtn whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleSubmit}>
            {activeMode === 'issue' ? 'Confirm Loan' : 'Confirm Return'}
          </ActionBtn>
        </FormSection>

        <LedgerSection>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1e3a8a' }}>Activity Ledger</h3>
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input type="text" placeholder="Filter..." style={{ background: '#f8fafc', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '8px', padding: '0.4rem 0.4rem 0.4rem 2rem', fontSize: '0.8rem', outline: 'none' }} />
            </div>
          </div>
          <div style={{ background: 'white', borderRadius: '16px', border: '1px solid rgba(0, 0, 0, 0.05)', overflow: 'hidden' }}>
            <DataTable columns={columns} data={transactions} loading={loading} />
          </div>
        </LedgerSection>
      </MainGrid>
    </PageContainer>
  );
};

const IconButton = styled.button`
  background: #f1f5f9;
  border: none;
  color: #64748b;
  padding: 0.5rem;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover { color: #1e40af; background: #e2e8f0; }
`;

export default Circulation;
