import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Book, 
  Layers, 
  FileText, 
  Archive,
  Download,
  Filter,
  Grid,
  List as ListIcon,
  RefreshCw,
  Box
} from 'lucide-react';
import DataTable, { Badge } from '../components/DataTable';
import { getBooks, getNonBooks, getPeriodicals, getBackVolumes, getDepartments, getCirculationStats } from '../api/libraryApi';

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

const ControlsRow = styled.div`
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

const TabContainer = styled.div`
  display: flex;
  gap: 0.4rem;
  background: white;
  padding: 0.4rem;
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  width: fit-content;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
`;

const Tab = styled.button`
  padding: 0.6rem 1.25rem;
  border-radius: 12px;
  border: none;
  background: ${props => props.active ? '#1e40af' : 'transparent'};
  color: ${props => props.active ? 'white' : '#64748b'};
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.9rem;
  
  &:hover {
    color: ${props => props.active ? 'white' : '#1e40af'};
    background: ${props => props.active ? '#1e40af' : '#f1f5f9'};
  }
`;

const SearchWrapper = styled.div`
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex: 1;
  max-width: 500px;
`;

const SearchInput = styled.div`
  position: relative;
  flex: 1;
  
  input {
    width: 100%;
    background: white;
    border: 1px solid rgba(0, 0, 0, 0.1);
    padding: 0.75rem 1rem 0.75rem 2.75rem;
    border-radius: 14px;
    color: #1e293b;
    outline: none;
    transition: all 0.3s ease;
    font-size: 0.95rem;
    
    &:focus { 
      border-color: #1e40af; 
      box-shadow: 0 0 15px rgba(30, 64, 175, 0.1);
      background: white;
    }

    &::placeholder { color: #94a3b8; }
  }
  
  svg { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: #64748b; }
`;

const SelectFilter = styled.select`
  background: white;
  border: 1px solid rgba(0, 0, 0, 0.1);
  padding: 0.75rem 1rem;
  border-radius: 14px;
  color: #1e293b;
  outline: none;
  font-size: 0.95rem;
  cursor: pointer;
  
  &:focus {
    border-color: #1e40af;
  }
  
  option {
    background: white;
    color: #1e293b;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 2.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 20px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  
  .label { color: #64748b; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.5rem; }
  .value { color: #1e293b; font-size: 1.75rem; font-weight: 800; line-height: 1; }
  .sub { color: #94a3b8; font-size: 0.75rem; margin-top: 0.5rem; font-weight: 500; }
`;

const Inventory = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('books');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [departments, setDepartments] = useState([]);
  const [selectedDept, setSelectedDept] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState({ total_books: 0, books_out: 0, books_in: 0, total_non_books: 0 });

  const tabs = [
    { id: 'books', label: 'Books', icon: Book },
    { id: 'non-books', label: 'Non-Books', icon: Archive },
    { id: 'periodicals', label: 'Periodicals', icon: Layers },
    { id: 'back-volumes', label: 'Back Volumes', icon: FileText }
  ];

  const columns = {
    books: [
      { header: 'Accession No', accessor: 'accession_no' },
      { header: 'Title', render: row => <span style={{ color: '#1e293b', fontWeight: 600 }}>{row.title}</span> },
      { header: 'Author', accessor: 'author' },
      { header: 'Dept', render: row => <Badge type="default">{row.department_name}</Badge> },
      { header: 'Qty', accessor: 'count' },
      { header: 'Issued', accessor: 'issued_count' },
      { header: 'Remaining', render: row => <Badge type={row.remaining_count > 0 ? 'success' : 'error'}>{row.remaining_count}</Badge> }
    ],
    'non-books': [
      { header: 'Ref No', accessor: 'non_book_id' },
      { header: 'Title', accessor: 'title' },
      { header: 'Type', accessor: 'item_type' },
      { header: 'Qty', accessor: 'count' },
      { header: 'Issued', accessor: 'issued_count' },
      { header: 'Remaining', render: row => <Badge type={row.remaining_count > 0 ? 'success' : 'error'}>{row.remaining_count}</Badge> }
    ],
    periodicals: [
      { header: 'Title', accessor: 'title' },
      { header: 'Frequency', accessor: 'frequency' },
      { header: 'Publisher', accessor: 'publisher' },
      { header: 'Subject', render: row => <Badge type="default">{row.subject_name}</Badge> }
    ],
    'back-volumes': [
      { header: 'Acc No', accessor: 'accession_no' },
      { header: 'Title', accessor: 'title' },
      { header: 'Volume', accessor: 'volume_no' },
      { header: 'Year', accessor: 'year' }
    ]
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = {
        department: selectedDept || undefined,
        search: searchQuery || undefined
      };
      
      let res;
      if (activeTab === 'books') res = await getBooks(params);
      else if (activeTab === 'non-books') res = await getNonBooks(params);
      else if (activeTab === 'periodicals') res = await getPeriodicals(params);
      else if (activeTab === 'back-volumes') res = await getBackVolumes(params);
      
      setData(res.data.results || res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(true); setTimeout(() => setLoading(false), 300); }
  };

  const fetchDepartments = async () => {
    try {
      const res = await getDepartments();
      setDepartments(res.data.results || res.data);
    } catch (err) { console.error(err); }
  };

  const fetchStats = async () => {
    try {
      const res = await getCirculationStats();
      setStats(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { 
    fetchDepartments();
    fetchStats();
  }, []);

  useEffect(() => { fetchData(); }, [activeTab, selectedDept, searchQuery]);

  return (
    <PageContainer>
      <PageHeader>
        <HeaderTitle>
          <h1>Repository Explorer</h1>
          <p>Organizing {data.length} assets across the medical library ecosystem.</p>
        </HeaderTitle>
        <Actions>
          <IconButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} title="Refresh">
            <RefreshCw size={20} />
          </IconButton>
          <IconButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} title="Export Data">
            <Download size={20} />
          </IconButton>
          <PrimaryButton whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => navigate('/add-book')}>
            <Plus size={20} /> New Asset
          </PrimaryButton>
        </Actions>
      </PageHeader>

      <StatsGrid style={{ marginBottom: '4rem', gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <StatCard style={{ background: 'white', border: '1px solid rgba(0, 0, 0, 0.05)', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)' }}>
          <div className="label" style={{ color: '#1e40af' }}>Grand Total Stock</div>
          <div className="value" style={{ color: '#1e293b' }}>{stats.total_items}</div>
          <div className="sub">Total assets in library</div>
        </StatCard>
        <StatCard style={{ background: 'white', border: '1px solid rgba(0, 0, 0, 0.05)', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)' }}>
          <div className="label" style={{ color: '#b45309' }}>Total Issued</div>
          <div className="value" style={{ color: '#1e293b' }}>{stats.total_out}</div>
          <div className="sub">Items currently out</div>
        </StatCard>
        <StatCard style={{ background: 'white', border: '1px solid rgba(0, 0, 0, 0.05)', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)' }}>
          <div className="label" style={{ color: '#15803d' }}>Total Available</div>
          <div className="value" style={{ color: '#1e293b' }}>{stats.total_in}</div>
          <div className="sub">Items in stock</div>
        </StatCard>
      </StatsGrid>

      <ControlsRow>
        <TabContainer>
          {tabs.map(tab => (
            <Tab 
              key={tab.id} 
              active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={18} />
              {tab.label}
            </Tab>
          ))}
        </TabContainer>
        
        <SearchWrapper>
          <SearchInput>
            <Search size={18} />
            <input 
              type="text" 
              placeholder={`Search ${activeTab}...`} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </SearchInput>
          <SelectFilter 
            value={selectedDept} 
            onChange={(e) => setSelectedDept(e.target.value)}
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept.id} value={dept.id}>{dept.name}</option>
            ))}
          </SelectFilter>
        </SearchWrapper>
      </ControlsRow>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          style={{ background: 'white', borderRadius: '32px', border: '1px solid rgba(0, 0, 0, 0.05)', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
        >
          <DataTable 
            columns={columns[activeTab]} 
            data={data} 
            loading={loading}
          />
        </motion.div>
      </AnimatePresence>
    </PageContainer>
  );
};

export default Inventory;
