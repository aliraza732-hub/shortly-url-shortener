// src/components/BoostSection/BoostSection.jsx
import React from "react";
import styled from "styled-components";
import bgDesktop from "../../assets/images/bg-boost-desktop.svg";
import bgMobile from '../../assets/images/bg-boost-mobile.svg'


import {
  
  BoostTitle,
  BoostButton,
} from "./BoostSection.styles";

const BoostContainer = styled.section`
  position: relative;
  background-color: ${({ theme }) => theme.colors.primary.purple950};
  background-image: url(${bgMobile});
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  text-align: center;
  padding: 4rem 1.5rem;
  color: #fff;
  width: 100%;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    background-image: url(${bgDesktop});
    padding: 5rem 1.5rem;
  }
`;

const BoostSection = () => {
  return (
    <BoostContainer>
      <BoostTitle>Boost your links today</BoostTitle>
      <BoostButton>Get Started</BoostButton>
      {/* <img src={bgDesktop} alt="" /> */}
    </BoostContainer>
  );
};

export default BoostSection;
