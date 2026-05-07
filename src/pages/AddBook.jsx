import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PlusCircle, 
  Book, 
  User, 
  Building, 
  Tag, 
  Globe, 
  Hash, 
  Layers, 
  CheckCircle2, 
  AlertCircle,
  RefreshCw,
  Library,
  ArrowRight
} from 'lucide-react';
import { getStats, getDepartments, getSubjects, createBook, createNonBook } from '../api/libraryApi';

const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  height: calc(100vh - 120px);
  display: flex;
  flex-direction: column;
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const HeaderTitle = styled.div`
  h1 { 
    font-size: 2rem; 
    font-weight: 800; 
    color: #1e3a8a; 
    margin-bottom: 0.25rem; 
    letter-spacing: -0.04em;
  }
  p { color: #64748b; font-size: 1rem; font-weight: 600; }
`;

const StatsCard = styled(motion.div)`
  background: white;
  padding: 0.75rem 1.25rem;
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  
  .icon-box {
    width: 36px;
    height: 36px;
    background: #f1f5f9;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #1e40af;
  }

  .info {
    .label { color: #64748b; font-size: 0.7rem; font-weight: 600; text-transform: uppercase; }
    .value { color: #1e293b; font-size: 1.25rem; font-weight: 800; }
  }
`;

const FormGrid = styled.form`
  background: white;
  padding: 2rem;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  overflow: hidden;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 1.5rem;
  }
`;

const TypeSelector = styled.div`
  grid-column: 1 / -1;
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const TypeButton = styled.button`
  flex: 1;
  padding: 0.75rem;
  border-radius: 12px;
  background: ${props => props.active ? '#1e40af' : '#f8fafc'};
  border: 1px solid ${props => props.active ? '#1e40af' : 'rgba(0, 0, 0, 0.05)'};
  color: ${props => props.active ? 'white' : '#64748b'};
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.active ? '#1e40af' : '#f1f5f9'};
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  label {
    font-size: 0.75rem;
    font-weight: 700;
    color: #475569;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding-left: 0.25rem;
  }

  .input-wrapper {
    position: relative;
    
    input, select {
      width: 100%;
      background: #f8fafc;
      border: 1px solid rgba(0, 0, 0, 0.08);
      padding: 0.75rem 0.75rem 0.75rem 2.5rem;
      border-radius: 12px;
      color: #1e293b;
      font-size: 0.9rem;
      outline: none;
      transition: all 0.3s ease;
      appearance: none;

      &:focus {
        border-color: #1e40af;
        background: white;
        box-shadow: 0 0 15px rgba(30, 64, 175, 0.05);
      }

      &::placeholder { color: #94a3b8; }
    }

    svg {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: #64748b;
    }
  }
`;

const FullWidth = styled.div`
  grid-column: 1 / -1;
`;

const SubmitButton = styled(motion.button)`
  width: 100%;
  background: #1e40af;
  color: white;
  border: none;
  padding: 0.9rem;
  border-radius: 14px;
  font-weight: 800;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  box-shadow: 0 4px 6px rgba(30, 64, 175, 0.2);
  margin-top: 0.5rem;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const FeedbackMessage = styled(motion.div)`
  margin-top: 2rem;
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

const AddBook = () => {
  const [assetType, setAssetType] = useState('book');
  const [formData, setFormData] = useState({
    accession_no: '',
    title: '',
    author: '',
    department: '',
    subject: '',
    publisher: '',
    edition: '',
    volume: '',
    item_id: '',
    item_type: 'CD',
    language: 'English',
    count: 1
  });

  const [departments, setDepartments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [stats, setStats] = useState({ totalBooks: 0, totalNonBooks: 0 });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [depRes, subRes, statRes] = await Promise.all([
          getDepartments(),
          getSubjects(),
          getStats()
        ]);
        setDepartments(depRes.data);
        setSubjects(subRes.data);
        setStats({ totalBooks: statRes.totalBooks, totalNonBooks: statRes.totalNonBooks });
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
      if (assetType === 'book') {
        const bookData = {
          accession_no: formData.accession_no,
          title: formData.title,
          author: formData.author,
          department: formData.department,
          subject: formData.subject,
          publisher: formData.publisher,
          edition: formData.edition,
          volume: formData.volume,
          language: formData.language,
          count: formData.count
        };
        await createBook(bookData);
      } else {
        const nonBookData = {
          item_id: formData.item_id,
          title: formData.title,
          item_type: formData.item_type,
          department: formData.department,
          subject: formData.subject,
          language: formData.language,
          count: formData.count
        };
        await createNonBook(nonBookData);
      }
      
      setStatus({ success: true, message: `${assetType === 'book' ? 'Book' : 'Non-Book Asset'} registered successfully in the repository!` });
      setFormData({
        accession_no: '',
        title: '',
        author: '',
        department: '',
        subject: '',
        publisher: '',
        edition: '',
        volume: '',
        item_id: '',
        item_type: 'CD',
        language: 'English',
        count: 1
      });
      // Refresh count
      const statRes = await getStats();
      setStats({ totalBooks: statRes.totalBooks, totalNonBooks: statRes.totalNonBooks });
    } catch (err) {
      setStatus({ success: false, message: `Failed to register ${assetType === 'book' ? 'book' : 'asset'}. Please check the ID/Accession Number.` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer>
      <PageHeader>
        <HeaderTitle>
          <h1>Asset Registration</h1>
          <p>Add new books or non-book assets to the central library repository.</p>
        </HeaderTitle>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <StatsCard 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="icon-box"><Book size={24} /></div>
            <div className="info">
              <div className="label">Total Books</div>
              <div className="value">{stats.totalBooks}</div>
            </div>
          </StatsCard>
          <StatsCard 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="icon-box"><Layers size={24} /></div>
            <div className="info">
              <div className="label">Non-Books</div>
              <div className="value">{stats.totalNonBooks}</div>
            </div>
          </StatsCard>
        </div>
      </PageHeader>

      <FormGrid onSubmit={handleSubmit}>
        <TypeSelector>
          <TypeButton 
            type="button" 
            active={assetType === 'book'} 
            onClick={() => { setAssetType('book'); setStatus(null); }}
          >
            Book Registration
          </TypeButton>
          <TypeButton 
            type="button" 
            active={assetType === 'non-book'} 
            onClick={() => { setAssetType('non-book'); setStatus(null); }}
          >
            Non-Book Asset
          </TypeButton>
        </TypeSelector>

        {assetType === 'book' ? (
          <Field>
            <label>Accession Number</label>
            <div className="input-wrapper">
              <Hash size={18} />
              <input 
                name="accession_no" 
                value={formData.accession_no} 
                onChange={handleChange} 
                placeholder="e.g. BK1002" 
                required={assetType === 'book'} 
              />
            </div>
          </Field>
        ) : (
          <Field>
            <label>Item ID</label>
            <div className="input-wrapper">
              <Hash size={18} />
              <input 
                name="item_id" 
                value={formData.item_id} 
                onChange={handleChange} 
                placeholder="e.g. CD1002" 
                required={assetType === 'non-book'} 
              />
            </div>
          </Field>
        )}

        <Field>
          <label>Title</label>
          <div className="input-wrapper">
            <Book size={18} />
            <input 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              placeholder="Enter full title..." 
              required 
            />
          </div>
        </Field>

        {assetType === 'book' && (
          <Field>
            <label>Primary Author</label>
            <div className="input-wrapper">
              <User size={18} />
              <input 
                name="author" 
                value={formData.author} 
                onChange={handleChange} 
                placeholder="Full name of author..." 
                required={assetType === 'book'} 
              />
            </div>
          </Field>
        )}

        {assetType === 'non-book' && (
          <Field>
            <label>Item Type</label>
            <div className="input-wrapper">
              <Layers size={18} />
              <select name="item_type" value={formData.item_type} onChange={handleChange} required={assetType === 'non-book'}>
                <option value="CD">CD</option>
                <option value="DVD">DVD</option>
                <option value="Map">Map</option>
                <option value="Journal">Journal</option>
              </select>
            </div>
          </Field>
        )}

        <Field>
          <label>Department</label>
          <div className="input-wrapper">
            <Building size={18} />
            <select name="department" value={formData.department} onChange={handleChange} required>
              <option value="">Select Department</option>
              {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
        </Field>

        <Field>
          <label>Subject Category</label>
          <div className="input-wrapper">
            <Tag size={18} />
            <select name="subject" value={formData.subject} onChange={handleChange} required>
              <option value="">Select Subject</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
        </Field>

        <Field>
          <label>Quantity / Count</label>
          <div className="input-wrapper">
            <Layers size={18} />
            <input 
              type="number"
              name="count" 
              value={formData.count} 
              onChange={handleChange} 
              min="1"
              required 
            />
          </div>
        </Field>

        {assetType === 'book' && (
          <>
            <Field>
              <label>Publisher</label>
              <div className="input-wrapper">
                <Globe size={18} />
                <input 
                  name="publisher" 
                  value={formData.publisher} 
                  onChange={handleChange} 
                  placeholder="Publisher details..." 
                />
              </div>
            </Field>
            <Field>
              <label>Edition</label>
              <div className="input-wrapper">
                <Layers size={18} />
                <input 
                  name="edition" 
                  value={formData.edition} 
                  onChange={handleChange} 
                  placeholder="e.g. 5th Edition" 
                />
              </div>
            </Field>
          </>
        )}

        <Field>
          <label>Language</label>
          <div className="input-wrapper">
            <Globe size={18} />
            <input 
              name="language" 
              value={formData.language} 
              onChange={handleChange} 
              placeholder="e.g. English" 
            />
          </div>
        </Field>

        <FullWidth>
          <SubmitButton 
            type="submit" 
            disabled={loading}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            {loading ? <RefreshCw className="animate-spin" /> : <PlusCircle size={22} />}
            {loading ? 'Processing...' : 'Register Asset'}
            {!loading && <ArrowRight size={18} style={{ marginLeft: 'auto' }} />}
          </SubmitButton>
        </FullWidth>

        <AnimatePresence>
          {status && (
            <FullWidth>
              <FeedbackMessage 
                success={status.success}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {status.success ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                {status.message}
              </FeedbackMessage>
            </FullWidth>
          )}
        </AnimatePresence>
      </FormGrid>
    </PageContainer>
  );
};

export default AddBook;
