// src/components/Hero/Hero.jsx
import React from 'react';
import {
  HeroContainer,
  HeroInner,
  HeroGrid,
  HeroText,
  HeroHeading,
  HeroSubheading,
  HeroActions,
  HeroButton,
  HeroIllustrationWrap,
  HeroImage,
} from './Hero.styles';

// replace with your real asset path
import heroIllustration from '../../assets/images/illustration-working.svg';

const Hero = () => {
  return (
    <HeroContainer aria-label="Hero">
      <HeroInner>
        <HeroGrid>
          {/* Left column: text */}
          <HeroText>
            <HeroHeading>
              More than just
              <br />
              shorter links
            </HeroHeading>

            <HeroSubheading>
              Build your brand’s recognition and get detailed insights on how your links are performing.
            </HeroSubheading>

            <HeroActions>
              <HeroButton aria-label="Get Started">Get Started</HeroButton>
            </HeroActions>
          </HeroText>

          {/* Right column: illustration */}
          <HeroIllustrationWrap>
            <HeroImage
              src={heroIllustration}
              alt="Person at desk illustration"
              draggable={false}
            />
          </HeroIllustrationWrap>
        </HeroGrid>
      </HeroInner>
    </HeroContainer>
  );
};

export default Hero;
