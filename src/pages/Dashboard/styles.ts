import styled from 'styled-components';

export const DashboardContainer = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: ${props => props.theme?.colors?.background || '#f0f2f5'};
  overflow: hidden;
`;

export const Sidebar = styled.aside`
  width: 280px;
  background-color: ${props => props.theme?.colors?.secondary || '#0f172a'};
  color: white;
  padding: 2.5rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;
  flex-shrink: 0;

  h2 {
    font-size: 1.5rem;
    color: ${props => props.theme?.colors?.primary || '#0070f3'};
    span { color: white; }
  }

  nav {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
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
        &:hover {
          background-color: rgba(255, 77, 77, 0.1);
        }
      }
    }
  }
`;

export const MainContent = styled.main`
  flex: 1;
  padding: 2.5rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2rem;

  header {
    h1 { color: ${props => props.theme?.colors?.secondary || '#0f172a'}; font-size: 2rem; }
    p { color: ${props => props.theme?.colors?.lightText || '#666666'}; margin-top: 0.25rem; }
  }
`;

export const AppointmentSection = styled.section`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid ${props => props.theme?.colors?.border || '#e2e8f0'};
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
    gap: 1rem;
  }

  h2 {
    font-size: 1.3rem;
    color: ${props => props.theme?.colors?.secondary || '#0f172a'};
  }

  .new-appointment {
    background-color: ${props => props.theme?.colors?.primary || '#0070f3'};
    color: white;
    border: none;
    padding: 0.7rem 1.4rem;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
    &:hover { background-color: #0051b3; }
  }

  .back-btn {
    background: none;
    border: 1px solid ${props => props.theme?.colors?.border || '#e2e8f0'};
    color: #333333;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 500;
    &:hover { background: #f8fafc; }
  }
`;

export const ConsultasTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;

  th, td {
    padding: 1rem;
    border-bottom: 1px solid ${props => props.theme?.colors?.border || '#e2e8f0'};
    text-align: left;
  }

  th {
    font-weight: 600;
    color: ${props => props.theme?.colors?.lightText || '#666666'};
    font-size: 0.85rem;
    text-transform: uppercase;
  }

  td {
    color: ${props => props.theme?.colors?.secondary || '#0f172a'};
    font-size: 0.95rem;
  }

  .doctor-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-weight: 600;

    img {
      width: 35px;
      height: 35px;
      border-radius: 50%;
      object-fit: cover;
    }
  }

  .time-badge {
    background-color: rgba(0, 112, 243, 0.1);
    color: ${props => props.theme?.colors?.primary || '#0070f3'};
    padding: 0.3rem 0.6rem;
    border-radius: 6px;
    font-weight: 600;
    font-size: 0.85rem;
  }

  .cancel-btn {
    background: none;
    border: none;
    color: #ff4d4d;
    cursor: pointer;
    font-weight: 500;
    font-size: 0.9rem;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    &:hover { background-color: rgba(255, 77, 77, 0.1); }
  }
`;

export const MedicoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
`;

export const MedicoCard = styled.div`
  background: white;
  border: 1px solid ${props => props.theme?.colors?.border || '#e2e8f0'};
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  img {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    object-fit: cover;
    margin-bottom: 1rem;
    border: 2px solid ${props => props.theme?.colors?.border || '#e2e8f0'};
  }

  h3 { font-size: 1.15rem; color: ${props => props.theme?.colors?.secondary || '#0f172a'}; margin-bottom: 0.25rem; }
  
  .badge {
    background-color: #f1f5f9;
    color: #475569;
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }

  .crm { font-size: 0.85rem; color: ${props => props.theme?.colors?.lightText || '#666666'}; margin-bottom: 1.5rem; }

  .horarios {
    display: flex;
    gap: 0.5rem;
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;

    button {
      flex: 1;
      min-width: 70px;
      background-color: #f8fafc;
      border: 1px solid ${props => props.theme?.colors?.border || '#e2e8f0'};
      color: ${props => props.theme?.colors?.secondary || '#0f172a'};
      padding: 0.5rem;
      border-radius: 6px;
      font-weight: 600;
      font-size: 0.85rem;
      cursor: pointer;
      transition: all 0.2s;

      &:hover {
        background-color: ${props => props.theme?.colors?.primary || '#0070f3'};
        color: white;
        border-color: ${props => props.theme?.colors?.primary || '#0070f3'};
      }
    }
  }
`;