// src/components/Footer/Footer.jsx
import React from "react";
import {
  FooterContainer,
  FooterContent,
  FooterLogo,
  FooterColumns,
  FooterColumn,
  ColumnTitle,
  FooterLink,
  SocialIcons,
  SocialLink,
} from "./Footer.styles";

import logo from "../../assets/images/logo.svg";
import facebookIcon from "../../assets/images/icon-facebook.svg";
import twitterIcon from "../../assets/images/icon-twitter.svg";
import pinterestIcon from "../../assets/images/icon-pinterest.svg";
import instagramIcon from "../../assets/images/icon-instagram.svg";

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        {/* Logo */}
        <FooterLogo src={logo} alt="Shortly logo" />

        {/* Links */}
        <FooterColumns>
          <FooterColumn>
            <ColumnTitle>Features</ColumnTitle>
            <FooterLink href="#">Link Shortening</FooterLink>
            <FooterLink href="#">Branded Links</FooterLink>
            <FooterLink href="#">Analytics</FooterLink>
          </FooterColumn>

          <FooterColumn>
            <ColumnTitle>Resources</ColumnTitle>
            <FooterLink href="#">Blog</FooterLink>
            <FooterLink href="#">Developers</FooterLink>
            <FooterLink href="#">Support</FooterLink>
          </FooterColumn>

          <FooterColumn>
            <ColumnTitle>Company</ColumnTitle>
            <FooterLink href="#">About</FooterLink>
            <FooterLink href="#">Our Team</FooterLink>
            <FooterLink href="#">Careers</FooterLink>
            <FooterLink href="#">Contact</FooterLink>
          </FooterColumn>
        </FooterColumns>

        {/* Social Icons */}
        <SocialIcons>
          <SocialLink href="#">
            <img src={facebookIcon} alt="Facebook" />
          </SocialLink>
          <SocialLink href="#">
            <img src={twitterIcon} alt="Twitter" />
          </SocialLink>
          <SocialLink href="#">
            <img src={pinterestIcon} alt="Pinterest" />
          </SocialLink>
          <SocialLink href="#">
            <img src={instagramIcon} alt="Instagram" />
          </SocialLink>
        </SocialIcons>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
