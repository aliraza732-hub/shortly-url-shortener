import React from "react";
import styled from "styled-components";
import Hero from "./components/Hero/Hero";
import Header from "./components/Header/Header";
import BoostSection from "./components/BoostSection/BoostSection";
import Footer from "./components/Footer/Footer";
import ShortenSection from "./components/ShortenSection/ShortenSection";
import Statistics from "./components/Statistics/Statistics";

const AppWrapper = styled.div``;

const App = () => {
  return (
    <AppWrapper>
      <Header />
      <Hero />
      <ShortenSection />
      <Statistics />
      <BoostSection />
      <Footer />
    </AppWrapper>
  );
};

export default App;
