import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  Building, 
  Tag, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  AlertCircle,
  RefreshCw,
  Search,
  Users
} from 'lucide-react';
import { 
  getDepartments, 
  createDepartment, 
  getSubjects, 
  createSubject,
  getMemberTypes,
  createMemberType
} from '../api/libraryApi';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 3rem;
  h1 { 
    font-size: 2.5rem; 
    font-weight: 800; 
    color: #1e3a8a; 
    letter-spacing: -0.04em;
  }
  p { color: #64748b; font-size: 1.1rem; font-weight: 600; }
`;

const Grid = styled.div`
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: 2rem;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const Section = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 24px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  
  .icon-box {
    width: 40px;
    height: 40px;
    background: #f1f5f9;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #1e40af;
  }

  h2 { color: #1e293b; font-size: 1.25rem; font-weight: 700; }
`;

const Form = styled.form`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;

  input {
    flex: 1;
    background: #f8fafc;
    border: 1px solid rgba(0, 0, 0, 0.1);
    padding: 0.8rem 1.25rem;
    border-radius: 12px;
    color: #1e293b;
    outline: none;
    transition: all 0.3s ease;

    &:focus {
      border-color: #1e40af;
      background: white;
    }
  }
`;

const AddButton = styled(motion.button)`
  background: #1e40af;
  color: white;
  border: none;
  padding: 0.8rem 1.25rem;
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 400px;
  overflow-y: auto;
  padding-right: 0.5rem;

  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
`;

const ListItem = styled(motion.div)`
  background: #f8fafc;
  padding: 1rem 1.25rem;
  border-radius: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #1e293b;
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  font-weight: 500;

  &:hover {
    background: white;
    border-color: #1e40af;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`;

const Settings = () => {
  const [depts, setDepts] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [memberTypes, setMemberTypes] = useState([]);
  const [newDept, setNewDept] = useState('');
  const [newSub, setNewSub] = useState('');
  const [newMemberType, setNewMemberType] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      const [d, s, m] = await Promise.all([getDepartments(), getSubjects(), getMemberTypes()]);
      setDepts(d.data);
      setSubjects(s.data);
      setMemberTypes(m.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleAddDept = async (e) => {
    e.preventDefault();
    if (!newDept) return;
    setLoading(true);
    try {
      await createDepartment({ name: newDept });
      setNewDept('');
      fetchData();
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleAddSub = async (e) => {
    e.preventDefault();
    if (!newSub) return;
    setLoading(true);
    try {
      await createSubject({ name: newSub });
      setNewSub('');
      fetchData();
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleAddMemberType = async (e) => {
    e.preventDefault();
    if (!newMemberType) return;
    setLoading(true);
    try {
      await createMemberType({ name: newMemberType });
      setNewMemberType('');
      fetchData();
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  return (
    <Container>
      <Header>
        <h1>System Configurations</h1>
        <p>Manage departments, subjects, and core library master data.</p>
      </Header>

      <Grid>
        <Section>
          <SectionHeader>
            <div className="icon-box"><Building size={20} /></div>
            <h2>Departments</h2>
          </SectionHeader>
          <Form onSubmit={handleAddDept}>
            <input 
              placeholder="Enter department name..." 
              value={newDept}
              onChange={(e) => setNewDept(e.target.value)}
            />
            <AddButton 
              type="submit" 
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? <RefreshCw className="animate-spin" size={18} /> : <Plus size={18} />}
              Add
            </AddButton>
          </Form>
          <List>
            {depts.map(d => (
              <ListItem key={d.id} layout>
                <span>{d.name}</span>
              </ListItem>
            ))}
          </List>
        </Section>

        <Section>
          <SectionHeader>
            <div className="icon-box"><Tag size={20} /></div>
            <h2>Subject Categories</h2>
          </SectionHeader>
          <Form onSubmit={handleAddSub}>
            <input 
              placeholder="Enter subject name..." 
              value={newSub}
              onChange={(e) => setNewSub(e.target.value)}
            />
            <AddButton 
              type="submit" 
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? <RefreshCw className="animate-spin" size={18} /> : <Plus size={18} />}
              Add
            </AddButton>
          </Form>
          <List>
            {subjects.map(s => (
              <ListItem key={s.id} layout>
                <span>{s.name}</span>
              </ListItem>
            ))}
          </List>
        </Section>
        <Section>
          <SectionHeader>
            <div className="icon-box"><Users size={20} /></div>
            <h2>Member Types</h2>
          </SectionHeader>
          <Form onSubmit={handleAddMemberType}>
            <input 
              placeholder="Enter member type (e.g., Student)..." 
              value={newMemberType}
              onChange={(e) => setNewMemberType(e.target.value)}
            />
            <AddButton 
              type="submit" 
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? <RefreshCw className="animate-spin" size={18} /> : <Plus size={18} />}
              Add
            </AddButton>
          </Form>
          <List>
            {memberTypes.map(m => (
              <ListItem key={m.id} layout>
                <span>{m.name}</span>
              </ListItem>
            ))}
          </List>
        </Section>
      </Grid>
    </Container>
  );
};

export default Settings;
