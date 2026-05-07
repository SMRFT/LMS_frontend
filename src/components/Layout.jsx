import React, { useState } from 'react';
import styled from 'styled-components';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const LayoutWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
  overflow-x: hidden;
`;

const MainContent = styled.main`
  flex: 1;
  margin-left: 310px; // Accommodate floating sidebar (280 + 30)
  width: calc(100% - 310px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  padding-right: 2vh;

  @media (max-width: 1024px) {
    margin-left: 0;
    width: 100%;
    padding-right: 0;
  }
`;

const PageContainer = styled.div`
  padding: 1.5rem 2.5rem 2.5rem;
  width: 100%;
  
  @media (max-width: 768px) {
    padding: 1rem 1.5rem 1.5rem;
  }
`;

const Overlay = styled.div`
  display: none;
  @media (max-width: 1024px) {
    display: ${props => props.show ? 'block' : 'none'};
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(8px);
    z-index: 950;
  }
`;

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <LayoutWrapper>
      <Overlay show={sidebarOpen} onClick={() => setSidebarOpen(false)} />
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <MainContent>
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <PageContainer>
          {children}
        </PageContainer>
      </MainContent>
    </LayoutWrapper>
  );
};

export default Layout;
