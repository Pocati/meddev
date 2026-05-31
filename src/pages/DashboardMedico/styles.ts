import styled from 'styled-components';

export const DashboardContainer = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: ${props => props.theme?.colors?.background || '#f0f2f5'};
  overflow: hidden;
`;

export const Sidebar = styled.aside`
  width: 260px;
  background-color: ${props => props.theme?.colors?.secondary || '#0f172a'};
  color: white;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;
  flex-shrink: 0;

  h2 {
    color: ${props => props.theme?.colors?.primary || '#0070f3'};
    span { color: white; }
  }

  nav {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    height: 100%;

    button, a {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.8rem 1rem;
      border-radius: 8px;
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.95rem;
      font-weight: 500;
      transition: all 0.2s;
      text-align: left;
      width: 100%;
      background: none;
      border: none;
      cursor: pointer;
      text-decoration: none;
      
      &.active, &:hover {
        background-color: rgba(255, 255, 255, 0.1);
        color: white;
      }

      &.logout {
        margin-top: auto;
        color: #ff4d4d;
        &:hover { background-color: rgba(255, 77, 77, 0.1); }
      }
    }
  }
`;

export const MainContent = styled.main`
  flex: 1;
  padding: 2.5rem;
  overflow-y: auto;

  header {
    margin-bottom: 2.5rem;
    h1 { color: ${props => props.theme?.colors?.secondary || '#0f172a'}; font-size: 2rem; }
    p { color: ${props => props.theme?.colors?.lightText || '#666666'}; margin-top: 0.25rem; }
  }
`;

export const AppointmentSection = styled.section`
  background: #ffffff;
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid ${props => props.theme?.colors?.border || '#e2e8f0'};
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.01);

  h2 {
    font-size: 1.25rem;
    color: ${props => props.theme?.colors?.secondary || '#0f172a'};
    margin-bottom: 1.5rem;
  }
`;

export const ConsultasTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;

  th, td {
    padding: 1.2rem 1rem;
    border-bottom: 1px solid ${props => props.theme?.colors?.border || '#e2e8f0'};
  }

  th {
    font-weight: 600;
    color: ${props => props.theme?.colors?.lightText || '#666666'};
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  td {
    color: ${props => props.theme?.colors?.secondary || '#0f172a'};
    font-size: 0.95rem;
  }

  tr:hover { background-color: rgba(0, 112, 243, 0.01); }

  .time-badge {
    display: inline-block;
    background-color: rgba(0, 112, 243, 0.1);
    color: ${props => props.theme?.colors?.primary || '#0070f3'};
    padding: 0.4rem 0.8rem;
    border-radius: 6px;
    font-weight: 600;
    font-size: 0.85rem;
  }
`;