// src/components/BoostSection/BoostSection.styles.js
import styled from "styled-components";
// import bgDesktop from "../../assets/images/bg-boost-desktop.svg";
// import bgMobile from "../../assets/images/bg-boost-mobile.svg";

// export const BoostContainer = styled.section`
//   position: relative;
//   background-color: ${({ theme }) => theme.colors.primary.purple950};
//   background-image: url(${bgMobile});
//   background-repeat: no-repeat;
//   background-position: center;
//   background-size: cover;
//   text-align: center;
//   padding: 4rem 1.5rem;
//   color: #fff;
//   width: 100%;

//   @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
//     background-image: url(${bgDesktop});
//     padding: 5rem 1.5rem;
//   }
// `;

export const BoostTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: white;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 2.3rem;
  }
`;

export const BoostButton = styled.button`
  background-color: ${({ theme }) => theme.colors.primary.blue400};
  border: none;
  border-radius: 50px;
  padding: 0.9rem 2rem;
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: hsl(180, 66%, 60%);
    transform: translateY(-2px);
  }
`;
