import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  Book, 
  Users, 
  Clock, 
  TrendingUp, 
  ArrowUpRight, 
  Calendar,
  UserCheck,
  Activity,
  Box,
  Layers,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import { getStats, getGateLog } from '../api/libraryApi';

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const Header = styled.div`
  margin-bottom: 3rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
  }

  .greeting {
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

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
`;

const Card = styled(motion.div)`
  background: white;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  border-radius: 24px;
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at top right, ${props => props.color}15, transparent 60%);
  }
`;

const IconBox = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: ${props => props.color}15;
  color: ${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  border: 1px solid ${props => props.color}30;
`;

const CardValue = styled.div`
  font-size: 2.25rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.25rem;
  font-family: ${({ theme }) => theme.fonts.heading};
`;

const CardTitle = styled.div`
  color: #94a3b8;
  font-size: 1rem;
  font-weight: 500;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1.8fr 1fr;
  gap: 1.5rem;
  
  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const Section = styled.div`
  background: white;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  border-radius: 24px;
  padding: 2rem;
  height: 100%;

  .title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    h2 { font-size: 1.5rem; font-weight: 800; color: #1e3a8a; }
  }
`;

const SectionTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;

  h2 {
    font-size: 1.4rem;
    font-weight: 700;
    color: #1e3a8a;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .view-all {
    color: ${({ theme }) => theme.colors.primaryLight};
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    &:hover { opacity: 0.8; }
  }
`;

const EntryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const EntryItem = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem;
  background: #f8fafc;
  border: 1px solid rgba(0, 0, 0, 0.05);
  border-radius: 20px;
  transition: all 0.3s ease;

  &:hover {
    background: #f1f5f9;
    transform: translateX(4px);
  }
  
  .user-info {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    
    .avatar {
      width: 48px;
      height: 48px;
      border-radius: 14px;
      background: ${({ theme }) => theme.colors.gradients.primary};
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
      font-size: 1.1rem;
      box-shadow: 0 4px 12px rgba(13, 148, 136, 0.3);
    }
    
    .details {
      .name { font-weight: 600; color: #1e293b; display: block; font-size: 1.05rem; }
      .meta { color: #64748b; font-size: 0.85rem; margin-top: 2px; }
    }
  }
  
  .badge {
    background: rgba(45, 212, 191, 0.1);
    color: #2dd4bf;
    padding: 6px 12px;
    border-radius: 10px;
    font-size: 0.8rem;
    font-weight: 600;
  }
`;

const CategoryCard = styled.div`
  margin-bottom: 2rem;
  
  .info {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 0.75rem;
    
    .name { color: #1e293b; font-weight: 600; font-size: 0.95rem; }
    .count { color: #64748b; font-size: 0.85rem; }
  }

  .bar-container {
    height: 8px;
    background: #f1f5f9;
    border-radius: 4px;
    overflow: hidden;
  }

  .bar {
    height: 100%;
    background: ${props => props.color};
    border-radius: 4px;
    box-shadow: 0 0 12px ${props => props.color}40;
  }
`;

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({ stats: null, log: [] });
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, logRes] = await Promise.all([getStats(), getGateLog()]);
        setData({ stats: statsRes.data, log: logRes.data.results || [] });
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const stats = [
    { title: 'Library Assets', value: (data.stats?.totalBooks + data.stats?.totalNonBooks) || '0', icon: Box, color: '#2dd4bf' },
    { title: 'Books Remaining', value: data.stats?.booksIn || '0', icon: Book, color: '#4ade80' },
    { title: 'Items Issued', value: data.stats?.issuedBooks || '0', icon: Activity, color: '#818cf8' },
    { title: 'Active Readers', value: data.stats?.activeMembers || '0', icon: Users, color: '#fbbf24' }
  ];

  if (loading) return <div style={{ padding: '100px', textAlign: 'center', color: '#64748b' }}>
    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}><RefreshCw size={40} /></motion.div>
  </div>;

  return (
    <Container>
      <Header>
        <div className="greeting">
          <h1>Analytics Overview</h1>
          <p>Welcome back! Here's what's happening in the library today.</p>
        </div>
        <div className="date-badge">
          <Calendar size={18} />
          {today}
        </div>
      </Header>

      <StatsGrid>
        {stats.map((stat, i) => (
          <Card 
            key={i} 
            color={stat.color}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <IconBox color={stat.color}>
              <stat.icon size={26} />
            </IconBox>
            <CardValue>{stat.value}</CardValue>
            <CardTitle>{stat.title}</CardTitle>
          </Card>
        ))}
      </StatsGrid>

      <ContentGrid>
        <Section>
          <SectionTitle>
            <h2><UserCheck size={22} color="#2dd4bf" /> Live Entry Stream</h2>
            <div className="view-all">See activity <ArrowRight size={16} /></div>
          </SectionTitle>
          <EntryList>
            {data.log.slice(0, 5).map((entry, i) => (
              <EntryItem 
                key={i} 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ delay: i * 0.05 }}
              >
                <div className="user-info">
                  <div className="avatar">{entry.member_name?.charAt(0) || 'M'}</div>
                  <div className="details">
                    <span className="name">{entry.member_name || 'Anonymous Member'}</span>
                    <span className="meta">{entry.reg_no}</span>
                  </div>
                </div>
                <div className="badge">
                  {new Date(entry.in_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </EntryItem>
            ))}
          </EntryList>
        </Section>

        <Section>
          <SectionTitle>
            <h2><Layers size={22} color="#fbbf24" /> Top Categories</h2>
          </SectionTitle>
          <div style={{ padding: '0.5rem 0' }}>
            {[
              { name: 'Medical Sciences', count: 450, color: '#2dd4bf' },
              { name: 'General Nursing', count: 380, color: '#818cf8' },
              { name: 'Pharmacy', count: 320, color: '#fbbf24' },
              { name: 'Anesthesia', count: 210, color: '#f43f5e' }
            ].map((cat, i) => (
              <CategoryCard key={i} color={cat.color}>
                <div className="info">
                  <span className="name">{cat.name}</span>
                  <span className="count">{cat.count} Books</span>
                </div>
                <div className="bar-container">
                  <motion.div 
                    className="bar"
                    initial={{ width: 0 }}
                    animate={{ width: `${(cat.count/500)*100}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                </div>
              </CategoryCard>
            ))}
          </div>
        </Section>
      </ContentGrid>
    </Container>
  );
};

export default Dashboard;
