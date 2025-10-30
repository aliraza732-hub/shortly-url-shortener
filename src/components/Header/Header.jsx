// src/components/Header/Header.jsx
import React, { useState } from "react";
import {
  HeaderContainer,
  Left,
  Logo,
  Nav,
  NavLinks,
  NavLink,
  AuthButtons,
  Hamburger,
  MobileMenu,
} from "./Header.styles";
import logo from "../../assets/images/logo.svg";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <HeaderContainer>
     <Left>
       <Logo>
        <img src={logo} alt="" />
       
      </Logo>
       <NavLinks>
          <NavLink href="#">Features</NavLink>
          <NavLink href="#">Pricing</NavLink>
          <NavLink href="#">Resources</NavLink>
        </NavLinks>
     </Left>

      <Nav>
        <AuthButtons>
          <a href="#">Login</a>
          <button>Sign Up</button>
        </AuthButtons>
      </Nav>

      <Hamburger onClick={toggleMenu}>
        <span />
        <span />
        <span />
      </Hamburger>

      {/* Mobile dropdown */}
      {isOpen && (
        <MobileMenu>
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Resources</a>
          <hr />
          <a href="#">Login</a>
          <button>Sign Up</button>
        </MobileMenu>
      )}
    </HeaderContainer>
  );
};

export default Header;
