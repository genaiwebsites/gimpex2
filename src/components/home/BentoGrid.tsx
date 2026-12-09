import React from "react";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { siteConfig } from "@/data/siteConfig";

export const BentoGrid: React.FC = () => {
  return (
    <div className="container">
      <div className="bento rvg in">
        <div className="bcell photo imgbox relative">
          <ImageWithFallback
            src="/images/factory/green-leaf-withering-line.jpg"
            alt="Commercial tea leaf withering trough lines and ventilation ducting"
            fill
            unoptimized
            sizes="(max-width: 980px) 50vw, 25vw"
          />
          <span className="cap">Withering line · Illustrative image</span>
        </div>

        <div className="bcell card">
          <span className="circ-top">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </span>
          <span className="num">{siteConfig.stats.yearsOfExperience}</span>
          <h4>Years in machinery manufacturing & supply</h4>
          <p>
            Manufacturing, supplying and commissioning tea processing machinery since 1995.
          </p>
        </div>

        <div className="bcell photo imgbox relative">
          <ImageWithFallback
            src="/images/factory/tea-processing-machinery.jpg"
            alt="Tea processing machinery in operation at factory: CTC and fermenting equipment"
            fill
            unoptimized
            sizes="(max-width: 980px) 50vw, 25vw"
          />
          <span className="cap">Processing line · Illustrative image</span>
        </div>

        <div className="bcell card lime">
          <span className="circ-top">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M8 7h9v9" />
            </svg>
          </span>
          <span className="num">5</span>
          <h4>EEPC export promotion awards</h4>
          <p>
            Awarded by the Engineering Export Promotion Council of India in 2005, 2006, 2010, 2016 and 2019.
          </p>
        </div>
      </div>
    </div>
  );
};
