// src/styles/GlobalStyles.js
import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  /* 🌐 CSS Reset */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 100%;
    scroll-behavior: smooth;
  }

  body {
    font-family: ${({ theme }) => theme.fonts.primary};
    background-color: #fff;
    color: ${({ theme }) => theme.colors.neutral.gray900};
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  /* 🧱 Headings */
  h1, h2, h3, h4, h5, h6 {
    color: ${({ theme }) => theme.colors.neutral.gray950};
    font-weight: 700;
    line-height: 1.2;
  }

  h1 {
    font-size: 2.5rem;
    @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
      font-size: 3.5rem;
    }
  }

  h2 {
    font-size: 2rem;
  }

  p {
    color: ${({ theme }) => theme.colors.neutral.gray500};
    font-weight: 500;
    margin-bottom: 1rem;
  }

  /* 🧭 Links */
  a {
    color: ${({ theme }) => theme.colors.primary.blue400};
    text-decoration: none;
    transition: color 0.2s ease-in-out;

    &:hover {
      color: ${({ theme }) => theme.colors.primary.purple950};
    }
  }

  /* 🔘 Buttons */
  button {
    font-family: inherit;
    font-weight: 700;
    cursor: pointer;
    border: none;
    border-radius: 50px;
    padding: 0.75rem 2rem;
    background-color: ${({ theme }) => theme.colors.primary.blue400};
    color: #fff;
    transition: background-color 0.3s ease;

    &:hover {
      background-color: hsl(180, 66%, 60%);
    }

    &:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }
  }

  /* 🧍 Input Styles */
  input {
    font-family: inherit;
    font-size: 1rem;
    padding: 0.75rem 1rem;
    border-radius: 8px;
    border: none;
    outline: none;
    width: 100%;
  }

  /* 🌗 Sections */
  section {
    padding: 4rem 1.5rem;

    @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
      padding: 6rem 0;
    }
  }

  /* 🦶 Footer Base */
  footer {
    background-color: ${({ theme }) => theme.colors.neutral.gray950};
    color: #fff;
  }
`;

export default GlobalStyles;
