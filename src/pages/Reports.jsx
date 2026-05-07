import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Calendar, 
  Filter, 
  Download, 
  Search,
  RefreshCw,
  BookOpen,
  ArrowRight,
  LogIn,
  Activity,
  Layers,
  Database
} from 'lucide-react';
import DataTable, { Badge } from '../components/DataTable';
import api from '../api/axios';

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 3rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .titles {
    h1 { 
      font-size: 2.5rem; 
      font-weight: 800; 
      color: #1e3a8a; 
      margin-bottom: 0.5rem; 
      letter-spacing: -0.04em;
    }
    p { color: #64748b; font-size: 1.1rem; font-weight: 600; }
  }
`;

const ReportTypeSelector = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  background: white;
  padding: 0.5rem;
  border-radius: 20px;
  width: fit-content;
  border: 1px solid rgba(0, 0, 0, 0.05);
`;

const TypeButton = styled.button`
  padding: 0.75rem 1.5rem;
  border-radius: 14px;
  border: none;
  background: ${props => props.active ? '#1e40af' : 'transparent'};
  color: ${props => props.active ? 'white' : '#64748b'};
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.2s ease;
  
  &:hover { background: ${props => props.active ? '#1e40af' : '#f1f5f9'}; }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);
  
  .label { font-size: 0.85rem; color: #64748b; font-weight: 700; text-transform: uppercase; margin-bottom: 0.5rem; }
  .value { font-size: 1.75rem; font-weight: 800; color: #1e293b; }
`;

const FilterSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  align-items: flex-end;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  
  label { font-size: 0.85rem; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; }
  
  input, select {
    background: #f8fafc;
    border: 1px solid rgba(0, 0, 0, 0.1);
    padding: 0.75rem 1rem;
    border-radius: 12px;
    color: #1e293b;
    outline: none;
    font-size: 0.95rem;
    &:focus { border-color: #1e40af; background: white; }
  }
`;

const PrimaryButton = styled(motion.button)`
  background: #1e40af;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  height: 46px;
`;

const Reports = () => {
  const [reportType, setReportType] = useState('circulation');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [itemType, setItemType] = useState('');
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState([]);
  const [counters, setCounters] = useState({ issue_counter: 0, return_counter: 0, renewal_counter: 0 });

  const fetchReport = async () => {
    setLoading(true);
    try {
      let endpoint = '';
      let params = { from_date: fromDate, to_date: toDate };

      if (reportType === 'circulation') endpoint = 'circulation/report/';
      else if (reportType === 'gate') endpoint = 'gate/report/';
      else if (reportType === 'inventory') {
        endpoint = itemType === 'NON_BOOK' ? 'nonbooks/' : 'books/';
        params = {}; // Inventory is full list for now
      }

      if (reportType === 'circulation' && itemType) params.item_type = itemType;

      const res = await api.get(endpoint, { params });
      setReportData(res.data.results || res.data || []);
      
      // Fetch counters
      const statRes = await api.get('circulation/stats/');
      setCounters({
        issue_counter: statRes.data.issue_counter,
        return_counter: statRes.data.return_counter,
        renewal_counter: statRes.data.renewal_counter
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, [reportType]);

  const circulationColumns = [
    { header: 'Date', render: row => <Badge type="default">{new Date(row.date).toLocaleDateString()}</Badge> },
    { header: 'Asset Title', render: row => <div style={{ fontWeight: 600, color: '#1e293b' }}>{row.item_title}</div> },
    { header: 'Recipient', render: row => <div>
      <div style={{ fontWeight: 600 }}>{row.member_name}</div>
      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{row.member_reg_no}</div>
    </div> },
    { header: 'Type', render: row => <Badge type={row.type === 'ISSUE' ? 'warning' : 'success'}>{row.type}</Badge> },
    { header: 'Quantity', accessor: 'quantity' },
    { header: 'Due Date', render: row => <div style={{ color: '#64748b' }}>{new Date(row.due_date).toLocaleDateString()}</div> }
  ];

  const gateColumns = [
    { header: 'Date', render: row => <Badge type="default">{new Date(row.in_time).toLocaleDateString()}</Badge> },
    { header: 'Member', render: row => <div>
      <div style={{ fontWeight: 600 }}>{row.member_name}</div>
      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{row.reg_no}</div>
    </div> },
    { header: 'Entry Time', render: row => <div style={{ fontWeight: 600 }}>{new Date(row.in_time).toLocaleTimeString()}</div> },
    { header: 'Exit Time', render: row => row.out_time ? <div>{new Date(row.out_time).toLocaleTimeString()}</div> : <Badge type="success">Active</Badge> },
    { header: 'Duration', render: row => row.lapsed_time ? <Badge type="info">{row.lapsed_time}</Badge> : '-' }
  ];

  const inventoryColumns = [
    { header: 'Department', accessor: 'department_name' },
    { header: 'Title', render: row => <div style={{ fontWeight: 600 }}>{row.title}</div> },
    { header: 'Volume', accessor: 'volume' },
    { header: 'ID', accessor: itemType === 'NON_BOOK' ? 'non_book_id' : 'accession_no' },
    { header: 'Quantity', accessor: 'count' }
  ];

  return (
    <Container>
      <Header>
        <div className="titles">
          <h1>Analytics & Reports</h1>
          <p>Generate detailed audit logs for library operations.</p>
        </div>
      </Header>

      <StatsGrid>
        <StatCard>
          <div className="label">Total Issues</div>
          <div className="value">{counters.issue_counter}</div>
        </StatCard>
        <StatCard>
          <div className="label">Total Returns</div>
          <div className="value">{counters.return_counter}</div>
        </StatCard>
        <StatCard>
          <div className="label">Total Renewals</div>
          <div className="value">{counters.renewal_counter}</div>
        </StatCard>
      </StatsGrid>

      <ReportTypeSelector>
        <TypeButton 
          active={reportType === 'circulation'} 
          onClick={() => setReportType('circulation')}
        >
          <BookOpen size={18} />
          Circulation History
        </TypeButton>
        <TypeButton 
          active={reportType === 'gate'} 
          onClick={() => setReportType('gate')}
        >
          <LogIn size={18} />
          Gate Access Logs
        </TypeButton>
        <TypeButton 
          active={reportType === 'inventory'} 
          onClick={() => setReportType('inventory')}
        >
          <Database size={18} />
          All Asset Details
        </TypeButton>
      </ReportTypeSelector>

      <FilterSection>
        {reportType !== 'inventory' && (
          <>
            <Field>
              <label>From Date</label>
              <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
            </Field>
            <Field>
              <label>To Date</label>
              <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
            </Field>
          </>
        )}
        {(reportType === 'circulation' || reportType === 'inventory') && (
          <Field>
            <label>Asset Type</label>
            <select value={itemType} onChange={(e) => setItemType(e.target.value)}>
              <option value="BOOK">Books</option>
              <option value="NON_BOOK">Non-Books</option>
            </select>
          </Field>
        )}
        <PrimaryButton 
          whileHover={{ scale: 1.02 }} 
          whileTap={{ scale: 0.98 }}
          onClick={fetchReport}
          disabled={loading}
        >
          {loading ? <RefreshCw className="animate-spin" size={18} /> : <Filter size={18} />}
          {reportType === 'inventory' ? 'Fetch List' : 'Generate Report'}
        </PrimaryButton>
      </FilterSection>

      <div style={{ background: 'white', borderRadius: '32px', border: '1px solid rgba(0, 0, 0, 0.05)', overflow: 'hidden', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
        <DataTable 
          columns={
            reportType === 'circulation' ? circulationColumns : 
            reportType === 'gate' ? gateColumns : 
            inventoryColumns
          } 
          data={reportData} 
          loading={loading} 
        />
      </div>
    </Container>
  );
};

export default Reports;
