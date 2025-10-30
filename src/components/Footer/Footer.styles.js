// src/components/Footer/Footer.styles.js
import styled from "styled-components";

export const FooterContainer = styled.footer`
  background-color: ${({ theme }) => theme.colors.neutral.gray950};
  color: #fff;
  padding: 4rem 1.5rem;
`;

export const FooterContent = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: 4rem;
  }
`;

export const FooterLogo = styled.img`
  filter: brightness(0) invert(1);
  width: 120px;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 140px;
  }
`;

export const FooterColumns = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  text-align: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: row;
    align-items: flex-start;
    gap: 5rem;
    text-align: left;
  }
`;

export const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

export const ColumnTitle = styled.h4`
  font-weight: 700;
  margin-bottom: 1rem;
  color: #fff;
  font-size: 1.05rem;
`;

export const FooterLink = styled.a`
  color: ${({ theme }) => theme.colors.neutral.gray400};
  font-size: 0.95rem;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary.blue400};
  }
`;

export const SocialIcons = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
`;

export const SocialLink = styled.a`
  display: inline-flex;
  transition: filter 0.3s ease, transform 0.2s ease;

  img {
    width: 24px;
    height: 24px;
  }

  &:hover {
    filter: brightness(0) saturate(100%) invert(65%) sepia(98%) saturate(502%) hue-rotate(135deg);
    transform: scale(1.1);
  }
`;
