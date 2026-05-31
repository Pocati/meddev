import styled from 'styled-components';

export const SpecialtiesSection = styled.section`
  padding: 5rem 10%;
  background-color: ${props => props.theme?.colors?.white || '#ffffff'};

  @media (max-width: ${props => props.theme?.breakpoints?.mobile || '768px'}) {
    padding: 3rem 5%;
  }
`;

export const SectionTitle = styled.div`
  text-align: center;
  margin-bottom: 4rem;
  font-size: 2rem;
  color: ${props => props.theme?.colors?.secondary || '#0f172a'};
  font-weight: 700;

  span {
    color: ${props => props.theme?.colors?.primary || '#0070f3'};
  }

  p {
    font-size: 1rem;
    color: ${props => props.theme?.colors?.lightText || '#666666'};
    font-weight: 400;
    margin-top: 0.5rem;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

export const Card = styled.div`
  background-color: ${props => props.theme?.colors?.background || '#f0f2f5'};
  padding: 2.5rem 2rem;
  border-radius: 16px;
  border: 1px solid ${props => props.theme?.colors?.border || '#e2e8f0'};
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  .icon-wrapper {
    font-size: 2rem;
    margin-bottom: 1.5rem;
    background-color: ${props => props.theme?.colors?.white || '#ffffff'};
    padding: 0.8rem;
    border-radius: 12px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.03);
  }

  h3 {
    font-size: 1.25rem;
    color: ${props => props.theme?.colors?.secondary || '#0f172a'};
    margin-bottom: 0.75rem;
  }

  p {
    font-size: 0.95rem;
    color: ${props => props.theme?.colors?.lightText || '#666666'};
    line-height: 1.5;
    margin-bottom: 1.5rem;
    flex-grow: 1;
  }

  span {
    font-size: 0.9rem;
    font-weight: 600;
    color: ${props => props.theme?.colors?.primary || '#0070f3'};
    transition: transform 0.2s;
  }

  &:hover {
    transform: translateY(-8px);
    background-color: ${props => props.theme?.colors?.white || '#ffffff'};
    box-shadow: 0 15px 30px rgba(0, 112, 243, 0.08);
    border-color: rgba(0, 112, 243, 0.2);

    span {
      transform: translateX(5px);
    }
  }
`;