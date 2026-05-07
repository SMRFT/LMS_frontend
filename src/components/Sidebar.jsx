import React from 'react';
import styled from 'styled-components';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  RefreshCw, 
  LogIn, 
  FileBarChart, 
  Settings,
  Library,
  ChevronRight,
  PlusCircle
} from 'lucide-react';

const SidebarContainer = styled.aside`
  width: 280px;
  height: 96vh;
  background: white;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 0, 0, 0.05);
  border-radius: 30px;
  display: flex;
  flex-direction: column;
  padding: 2rem 1.5rem;
  position: fixed;
  left: 2vh;
  top: 2vh;
  z-index: 1000;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  @media (max-width: 1024px) {
    height: 100vh;
    left: 0;
    top: 0;
    border-radius: 0;
    background: white;
    transform: ${props => props.isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0.5rem 3rem;
  
  .icon-box {
    width: 44px;
    height: 44px;
    background: ${({ theme }) => theme.colors.gradients.primary};
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 16px -4px rgba(13, 148, 136, 0.5);
  }

  span {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-weight: 700;
    font-size: 1.5rem;
    letter-spacing: -0.02em;
    color: #1e3a8a;
  }
`;

const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
`;

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.9rem 1.25rem;
  border-radius: 16px;
  color: #64748b;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    background: #f1f5f9;
    color: #1e40af;
  }

  &.active {
    background: ${({ theme }) => theme.colors.primary};
    color: white;
    box-shadow: 0 10px 20px -5px rgba(30, 64, 175, 0.3);
    
    .chevron {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .content {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .chevron {
    opacity: 0;
    transform: translateX(-10px);
    transition: all 0.3s ease;
  }
`;

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/inventory', icon: BookOpen, label: 'Inventory' },
    { path: '/add-book', icon: PlusCircle, label: 'Add New Books' },
    { path: '/members', icon: Users, label: 'Members' },
    { path: '/circulation', icon: RefreshCw, label: 'Circulation' },
    { path: '/gate', icon: LogIn, label: 'Gate Entry' },
    { path: '/reports', icon: FileBarChart, label: 'Reports' },
  ];

  return (
    <SidebarContainer isOpen={isOpen}>
      <Logo>
        <div className="icon-box">
          <Library size={24} color="white" />
        </div>
        <span>SMRFT LM</span>
      </Logo>
      <NavList>
        {menuItems.map((item) => (
          <StyledNavLink key={item.path} to={item.path}>
            <div className="content">
              <item.icon size={20} />
              {item.label}
            </div>
            <ChevronRight size={16} className="chevron" />
          </StyledNavLink>
        ))}
      </NavList>
      
      <div style={{ marginTop: 'auto' }}>
        <StyledNavLink to="/settings">
          <div className="content">
            <Settings size={20} />
            Settings
          </div>
        </StyledNavLink>
      </div>
    </SidebarContainer>
  );
};

export default Sidebar;
