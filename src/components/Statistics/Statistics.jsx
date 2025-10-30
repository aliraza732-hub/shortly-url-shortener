import React from "react";
import { motion } from "framer-motion";
import {
  StatsSection,
  StatsIntro,
  StatsTitle,
  StatsText,
  StatsGrid,
  StatCard,
  IconWrapper,
  LineConnector,
  CardTitle,
  CardText,
} from "./Statistics.styles";

import brandIcon from "../../assets/images/icon-brand-recognition.svg";
import recordsIcon from "../../assets/images/icon-detailed-records.svg";
import customizeIcon from "../../assets/images/icon-fully-customizable.svg";

const Statistics = () => {
  const cards = [
    {
      icon: brandIcon,
      title: "Brand Recognition",
      text: "Boost your brand recognition with each click. Generic links don’t mean a thing. Branded links help instill confidence in your content.",
    },
    {
      icon: recordsIcon,
      title: "Detailed Records",
      text: "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps improve your marketing strategy.",
    },
    {
      icon: customizeIcon,
      title: "Fully Customizable",
      text: "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.",
    },
  ];

  return (
    <StatsSection>
      <StatsIntro>
        <StatsTitle>Advanced Statistics</StatsTitle>
        <StatsText>
          Track how your links are performing across the web with our advanced
          statistics dashboard.
        </StatsText>
      </StatsIntro>

      <StatsGrid>
        {cards.map((card, index) => (
          <StatCard
            as={motion.div}
            key={index}
            offset={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <IconWrapper>
              <img src={card.icon} alt={card.title} />
            </IconWrapper>

            <CardTitle>{card.title}</CardTitle>
            <CardText>{card.text}</CardText>
          </StatCard>
        ))}
        <LineConnector />
      </StatsGrid>
    </StatsSection>
  );
};

export default Statistics;
