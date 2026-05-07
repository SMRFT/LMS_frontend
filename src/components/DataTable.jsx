import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const TableContainer = styled.div`
  background: transparent;
  border-radius: 20px;
  overflow-x: auto; // Enable horizontal scroll on mobile
  margin-top: 24px;
  
  /* Custom scrollbar for the table */
  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.05);
    border-radius: 10px;
  }
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 600px; // Ensure table doesn't squeeze too much
`;

const Th = styled.th`
  text-align: left;
  padding: 1.25rem 1.5rem;
  color: #64748b;
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: #f8fafc;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
`;

const Td = styled.td`
  padding: 1.25rem 1.5rem;
  color: #1e293b;
  font-size: 0.95rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.03);
`;

const Tr = styled(motion.tr)`
  transition: all 0.2s ease;
  
  &:hover {
    background: #f1f5f9;
  }
  
  &:last-child ${Td} {
    border-bottom: none;
  }
`;

const LoadingContainer = styled.div`
  padding: 4rem;
  text-align: center;
  color: #64748b;
`;

const BadgeContainer = styled.span`
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  
  background: ${props => {
    switch(props.type) {
      case 'success': return 'rgba(74, 222, 128, 0.1)';
      case 'warning': return 'rgba(251, 191, 36, 0.1)';
      case 'danger': return 'rgba(244, 63, 94, 0.1)';
      default: return 'rgba(148, 163, 184, 0.1)';
    }
  }};
  
  color: ${props => {
    switch(props.type) {
      case 'success': return '#4ade80';
      case 'warning': return '#fbbf24';
      case 'danger': return '#f43f5e';
      default: return '#94a3b8';
    }
  }};
`;

export const Badge = ({ children, type }) => (
  <BadgeContainer type={type}>
    {children}
  </BadgeContainer>
);

const DataTable = ({ columns, data, loading }) => {
  if (loading) return <LoadingContainer>Loading data...</LoadingContainer>;
  if (!data || data.length === 0) return <LoadingContainer>No records found.</LoadingContainer>;

  return (
    <TableContainer>
      <StyledTable>
        <thead>
          <tr>
            {columns.map((col, idx) => (
              <Th key={idx}>{col.header}</Th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIdx) => (
            <Tr 
              key={rowIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: rowIdx * 0.05 }}
            >
              {columns.map((col, colIdx) => (
                <Td key={colIdx}>
                  {col.render ? col.render(row) : row[col.accessor]}
                </Td>
              ))}
            </Tr>
          ))}
        </tbody>
      </StyledTable>
    </TableContainer>
  );
};

export default DataTable;
