// src/components/ShortenSection/ShortenSection.styles.js
import styled from "styled-components";
import bgDesktop from "../../assets/images/bg-shorten-desktop.svg";
import bgMobile from "../../assets/images/bg-shorten-mobile.svg";

export const ShortenContainer = styled.section`
  position: relative;
  background-color: ${({ theme }) => theme.colors.primary.purple950};
  background-image: url(${bgMobile});
  background-repeat: no-repeat;
  background-position: top right;
  background-size: cover;
  border-radius: 10px;
  padding: 2rem 1.5rem;
  width: 90%;
  max-width: 1440px;
  margin: -5rem auto 4rem; /* overlaps hero section slightly */

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    background-image: url(${bgDesktop});
    background-position: top right;
    padding: 3rem 3rem;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    padding: 3.5rem 4rem;
  }
`;

export const ShortenForm = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: row;
    align-items: stretch;
    gap: 1.5rem;
  }
`;

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  border: ${({ $error, theme }) =>
    $error ? `2px solid ${theme.colors.secondary.red400}` : "none"};

  border-radius: 8px;
  
  padding: ${({ $error }) => ($error ? "0.2rem" : "0")};
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: row;
    gap: 1rem;
  }
`;

export const Input = styled.input`
  flex: 1;
  padding: 0.9rem 1.2rem;
  border-radius: 8px;
  border: none;
  outline: none;
  font-size: 1rem;
  font-family: inherit;
  color: ${({ theme }) => theme.colors.neutral.gray950};

  &::placeholder {
    color: ${({ theme }) => theme.colors.neutral.gray400};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 1rem 1.5rem;
  }
`;

export const Button = styled.button`
  margin-top: 1rem;
  border: none;
  border-radius: 8px;
  padding: 0.9rem 1.5rem;
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
  background-color: ${({ theme }) => theme.colors.primary.blue400};
  transition: background-color 0.3s ease, transform 0.2s ease;
  cursor: pointer;
  width: 100%;

  &:hover {
    background-color: hsl(180, 66%, 60%);
    transform: translateY(-2px);
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin-top: 0;
    width: auto;
  }
`;
export const ErrorMessage = styled.p`
  color: ${({ theme }) => theme.colors.secondary.red400};
  font-size: 0.9rem;
  font-style: italic;
  margin-top: 0.5rem;
  text-align: left;
`;
