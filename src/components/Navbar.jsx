import React from 'react';
import styled from 'styled-components';
import { Bell, User, Menu, Moon, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Nav = styled.nav`
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  background: transparent;
  position: sticky;
  top: 0;
  z-index: 900;
`;

const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;
`;

const IconButton = styled(motion.button)`
  background: #f1f5f9;
  border: 1px solid rgba(0, 0, 0, 0.05);
  color: #64748b;
  padding: 0.6rem;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: #1e40af;
    border-color: #cbd5e1;
    background: #e2e8f0;
  }
`;

const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem;
  padding-left: 1rem;
  border-left: 1px solid #e2e8f0;
  cursor: pointer;

  .info {
    text-align: right;
    .name { color: #1e293b; font-weight: 700; font-size: 0.9rem; display: block; }
    .role { color: #64748b; font-size: 0.75rem; font-weight: 600; }
  }

  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: ${({ theme }) => theme.colors.primary};
    padding: 2px;
    
    .inner {
      width: 100%;
      height: 100%;
      background: white;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  @media (max-width: 640px) {
    .info { display: none; }
  }
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #1e293b;
  cursor: pointer;
  
  @media (max-width: 1024px) {
    display: block;
    margin-right: 1rem;
  }
`;

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();

  return (
    <Nav>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <MenuButton onClick={toggleSidebar}>
          <Menu size={24} />
        </MenuButton>
      </div>

      <NavRight>
        <IconButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Bell size={20} />
        </IconButton>
        
        <ProfileSection>
          <div className="info">
            <span className="name">{user?.first_name || 'Librarian'}</span>
            <span className="role">{user?.user_type_name || 'Administrator'}</span>
          </div>
          <div className="avatar">
            <div className="inner">
              <User size={20} color="#1e40af" />
            </div>
          </div>
        </ProfileSection>

        <IconButton 
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.95 }}
          onClick={logout}
          title="Logout"
        >
          <LogOut size={20} />
        </IconButton>
      </NavRight>
    </Nav>
  );
};

export default Navbar;
