import React, { useState } from "react";
import {
  ShortenContainer,
  ShortenForm,
  InputWrapper,
  Input,
  Button,
  ErrorMessage,
} from "./ShortenSection.styles";
import ShortenedLinksList from "./ShortenedLinksList";

const ShortenSection = () => {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [shortenedLinks, setShortenedLinks] = useState([]);

  // ✅ Main function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!inputValue.trim()) {
      setError("Please add a link");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.shrtco.de/v2/shorten?url=${inputValue}`
      );
      const data = await response.json();
      console.log(data.result.full_short_link);

      // const data = await response.json();
      // console.log("API response:", data);

      if (data.error) {
        setError("Invalid URL. Please try again.");
        setLoading(false);
        return;
      }

      // ✅ Save the new shortened link
      const newLink = {
        original: inputValue,
        short: data.result_url,
      };

      setShortenedLinks((prev) => [newLink, ...prev]);
      setInputValue("");
    } catch (err) {
      setError("Something went wrong. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ShortenContainer>
      <ShortenForm onSubmit={handleSubmit}>
        <InputWrapper>
          <Input
            type="text"
            placeholder="Shorten a link here..."
            aria-label="Enter a link to shorten"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              if (error) setError("");
            }}
            $error={!!error}
          />
          <Button type="submit" disabled={loading}>
            {loading ? "Shortening..." : "Shorten It!"}
          </Button>
        </InputWrapper>
      </ShortenForm>

      {/* ✅ Display the list of shortened links */}
      <ShortenedLinksList links={shortenedLinks} />
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </ShortenContainer>
  );
};

export default ShortenSection;
