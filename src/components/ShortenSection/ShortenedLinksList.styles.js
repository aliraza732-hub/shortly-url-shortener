import styled from "styled-components";

export const LinksWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 90%;
  max-width: 1440px;
  margin: 0 auto;
`;

export const LinkCard = styled.div`
  background: #fff;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  text-align: left;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 1.2rem 2rem;
  }
`;

export const OriginalLink = styled.p`
  color: ${({ theme }) => theme.colors.neutral.gray950};
  font-size: 1rem;
  word-break: break-all;
  margin-bottom: 0.75rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.neutral.gray400};
  padding-bottom: 0.5rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }
`;

export const ShortLink = styled.a`
  color: ${({ theme }) => theme.colors.primary.blue400};
  font-weight: 700;
  text-decoration: none;
  margin-right: 1rem;

  &:hover {
    text-decoration: underline;
  }
`;

export const CopyButton = styled.button`
  background-color: ${({ $copied, theme }) =>
    $copied ? theme.colors.primary.purple950 : theme.colors.primary.blue400};
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1.5rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: ${({ $copied }) =>
      $copied ? "hsl(257, 27%, 36%)" : "hsl(180, 66%, 60%)"};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: 100%;
    margin-top: 0.5rem;
  }
`;
