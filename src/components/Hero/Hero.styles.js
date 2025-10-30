// src/components/Hero/Hero.styles.js
import styled, { keyframes } from 'styled-components';

/* Animations */
const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideInRight = keyframes`
  from { opacity: 0; transform: translateX(48px); }
  to { opacity: 1; transform: translateX(0); }
`;

/* Outer section — allow the illustration to overflow horizontally on wide screens */
export const HeroContainer = styled.section`
  width: 100%;
  background: transparent;
  padding: 3.5rem 1.5rem 6rem;
  box-sizing: border-box;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 4.5rem 2rem 6.5rem;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    padding: 5.5rem 2.5rem 8rem;
  }

  @media (min-width: 1440px) {
    padding: 6.5rem 3rem 9rem;
  }
`;

/* Inner container that caps width and centers content */
export const HeroInner = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  box-sizing: border-box;
  width: 100%;
`;

/* Layout:
   - Mobile: column (text above image)
   - Desktop: two-column grid (text left, image right)
*/
export const HeroGrid = styled.div`
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 2.25rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: grid;
    grid-template-columns: 1fr 560px; /* text column flexible, image column fixed-ish */
    align-items: start;
    gap: 2.5rem;
  }

  @media (min-width: 1440px) {
    grid-template-columns: 1fr 640px;
    gap: 4rem;
  }
`;

/* Left text column */
export const HeroText = styled.div`
  animation: ${fadeInUp} 0.8s ease both;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    align-items: flex-start;
    text-align: left;
    justify-content: center;
    padding-top: 1.5rem; /* nudges text slightly down visually */
  }
`;

/* Heading tuned for desktop multiline visual */
export const HeroHeading = styled.h1`
  color: ${({ theme }) => theme.colors.neutral.gray950};
  font-weight: 800;
  line-height: 1.05;
  margin-bottom: 1rem;
  font-size: 2.25rem; /* base mobile size */
  letter-spacing: -0.02em;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 2.75rem;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    font-size: 3.75rem; /* large heading for desktop */
    line-height: 1.05; /* tight lines like design */
    margin-bottom: 1.25rem;
  }

  @media (min-width: 1440px) {
    font-size: 4.6rem;
  }
`;

/* Subheading / support copy */
export const HeroSubheading = styled.p`
  color: ${({ theme }) => theme.colors.neutral.gray500};
  max-width: 540px;
  font-weight: 500;
  margin-bottom: 1.75rem;
  font-size: 1.05rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    font-size: 1.125rem;
    margin-bottom: 2rem;
  }
`;

/* CTA row — left-aligned on desktop */
export const HeroActions = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 1rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    justify-content: flex-start;
  }
`;

export const HeroButton = styled.button`
  background-color: ${({ theme }) => theme.colors.primary.blue400};
  color: #fff;
  border-radius: 50px;
  padding: 0.85rem 1.9rem;
  font-weight: 700;
  font-size: 1rem;
  box-shadow: 0 6px 18px rgba(0,0,0,0.06);
  transition: transform .15s ease, filter .15s ease;

  &:hover { transform: translateY(-2px); filter: brightness(1.02); }
`;

/* Illustration wrapper — allows overflow & positioning tweaks */
export const HeroIllustrationWrap = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${slideInRight} 0.95s cubic-bezier(.22,.9,.35,1) both;
  position: relative; /* for potential absolute positioning of the image */

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    justify-content: flex-end;
    align-items: flex-start;
    margin-top: 0.4rem;
  }
`;

/* Image itself — larger on desktop and allowed to overflow to the right */
export const HeroImage = styled.img`
  display: block;
  width: min(86%, 520px);
  height: auto;
  object-fit: contain;
  user-select: none;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    width: 100%;
    max-width: 640px;
    transform: translateX(8%); /* slight push right creating the "float" effect */
  }

  @media (min-width: 1440px) {
    max-width: 760px;
    transform: translateX(12%);
  }
`;
