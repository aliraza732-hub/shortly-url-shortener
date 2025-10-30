// src/components/Statistics/Statistics.styles.js
import styled from "styled-components";
import { motion } from "framer-motion";

export const StatsSection = styled.section`
  background-color: ${({ theme }) => theme.colors.neutral.gray100 || "#f0f1f6"};
  text-align: center;
  padding: 6rem 1.5rem;
`;

export const StatsIntro = styled.div`
  max-width: 600px;
  margin: 0 auto 4rem;
`;

export const StatsTitle = styled.h2`
  color: ${({ theme }) => theme.colors.neutral.gray950};
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    font-size: 2.3rem;
  }
`;

export const StatsText = styled.p`
  color: ${({ theme }) => theme.colors.neutral.gray500};
  font-size: 1rem;
  line-height: 1.7;
`;

/* === Cards Container === */
export const StatsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5rem;
  position: relative;
  max-width: 1100px;
  margin: 0 auto;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: row;
    align-items: stretch;
    justify-content: center;
    gap: 2rem;
  }
`;

/* === Individual Card === */
export const StatCard = styled(motion.div)`
  background-color: #fff;
  padding: 4rem 2rem 2.5rem;
  border-radius: 8px;
  position: relative;
  box-shadow: 0px 2px 15px rgba(0, 0, 0, 0.05);
  z-index: 2;
  flex: 1;
  text-align: center;
  transition: all 0.3s ease;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    text-align: left;
    margin-top: ${({ offset }) => offset * 2}rem; /* 🪜 step offset */
  }
`;

/* === Icon Circle === */
export const IconWrapper = styled.div`
  width: 80px;
  height: 80px;
  background-color: ${({ theme }) => theme.colors.primary.purple950};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: -40px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    left: 2rem;
    transform: none;
  }

  img {
    width: 40px;
    height: 40px;
  }
`;

export const CardTitle = styled.h3`
  color: ${({ theme }) => theme.colors.neutral.gray950};
  font-size: 1.25rem;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
  font-weight: 700;
`;

export const CardText = styled.p`
  color: ${({ theme }) => theme.colors.neutral.gray500};
  font-size: 0.95rem;
  line-height: 1.7;
`;

/* === Connecting Line === */
export const LineConnector = styled.div`
  content: "";
  position: absolute;
  background-color: ${({ theme }) => theme.colors.primary.blue400};
  z-index: 1;

  /* Vertical connector on mobile */
  width: 8px;
  height: calc(100% - 100px);
  left: 50%;
  top: 70px;
  transform: translateX(-50%);

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    /* Horizontal connector on desktop */
    width: calc(100% - 6rem);
    height: 8px;
    top: 130px;
    left: 3rem;
    transform: none;
  }
`;
