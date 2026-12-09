import React from "react";

const clientNames = [
  "Tata Tea",
  "McLeod Russel",
  "Kenya Tea Development Agency",
  "Goodricke Group",
  "Brown & Company",
  "Jay Shree Tea",
  "Finlay Vietnam",
  "PT. Melania",
  "Brooke Bond",
  "Phuben Tea Co.",
  "Uganda Tea Corporation",
  "Tanganda Tea",
  "Assam Company",
  "Sotik Tea",
  "Pfunda Tea",
  "Gisovu Tea Company",
];

export const ClientMarquee: React.FC = () => {
  const marqueeString = clientNames.join(" · ") + " · ";

  return (
    <section className="strip">
      <div className="container">
        <p className="cap">
          The Tea Machinery People · Trusted by 66 major clients across India, Africa, Asia and Oceania
        </p>
      </div>
      <div className="mq">
        <div className="mq-track">
          <span>{marqueeString}</span>
          <span>{marqueeString}</span>
        </div>
      </div>
    </section>
  );
};
