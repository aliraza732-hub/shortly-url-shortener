import React, { useState } from "react";
import styled from "styled-components";

const LinkCard = styled.div`
  background-color: #fff;
  border-radius: 8px;
  padding: 1rem 1.5rem;
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

const OriginalLink = styled.p`
  color: ${({ theme }) => theme.colors.neutral.gray950};
  font-size: 0.95rem;
  word-break: break-all;
`;

const ShortLink = styled.a`
  color: ${({ theme }) => theme.colors.primary.blue400};
  text-decoration: none;
  font-weight: 700;

  &:hover {
    text-decoration: underline;
  }
`;

const CopyButton = styled.button`
  background-color: ${({ copied, theme }) =>
    copied ? theme.colors.primary.purple950 : theme.colors.primary.blue400};
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 0.5rem 1.25rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background-color: ${({ copied }) =>
      copied ? "hsl(257, 27%, 36%)" : "hsl(180, 66%, 60%)"};
  }
`;

const ShortenedLinksList = ({ links }) => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleCopy = async (shortUrl, index) => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  return (
    <>
      {links.map((link, index) => (
        <LinkCard key={index}>
          <OriginalLink>{link.original}</OriginalLink>
          <ShortLink href={link.short} target="_blank" rel="noreferrer">
            {link.short}
          </ShortLink>
          <CopyButton
            onClick={() => handleCopy(link.short, index)}
            copied={copiedIndex === index}
          >
            {copiedIndex === index ? "Copied!" : "Copy"}
          </CopyButton>
        </LinkCard>
      ))}
    </>
  );
};

export default ShortenedLinksList;
