// src/components/Header/Header.styles.js
import styled from 'styled-components';

export const HeaderContainer = styled.header`
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const Left = styled.div`
display: flex;
gap: 3rem;
align-items: center;
`

 export const Logo = styled.h1`
   font-weight: 700;
   color: ${({ theme }) => theme.colors.neutral.gray950};
   font-size: 1.5rem;
   cursor: pointer;
 `;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 3rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

export const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
`;

export const NavLink = styled.a`
  color: ${({ theme }) => theme.colors.neutral.gray500};
  font-weight: 600;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.neutral.gray950};
  }
`;

export const AuthButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;

  a {
    color: ${({ theme }) => theme.colors.neutral.gray500};
    font-weight: 600;
  }

  button {
    background-color: ${({ theme }) => theme.colors.primary.blue400};
    color: white;
    font-weight: 700;
    padding: 0.5rem 1.5rem;
    border-radius: 25px;

    &:hover {
      opacity: 0.8;
    }
  }
`;

export const Hamburger = styled.div`
  display: none;
  flex-direction: column;
  cursor: pointer;
  gap: 6px;

  span {
    width: 25px;
    height: 3px;
    background: ${({ theme }) => theme.colors.neutral.gray950};
    border-radius: 2px;
    transition: all 0.3s ease;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
  }
`;

export const MobileMenu = styled.div`
  position: absolute;
  top: 80px;
  left: 1.5rem;
  right: 1.5rem;
  background: ${({ theme }) => theme.colors.primary.purple950};
  color: white;
  border-radius: 10px;
  padding: 2rem 1rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  z-index: 1000;

  a {
    color: white;
    font-weight: 600;
  }

  hr {
    border: 0;
    height: 1px;
    background: ${({ theme }) => theme.colors.neutral.gray500};
    opacity: 0.3;
  }

  button {
    background: ${({ theme }) => theme.colors.primary.blue400};
    border-radius: 25px;
    color: white;
    padding: 0.75rem 0;
    font-weight: 700;
  }
`;
