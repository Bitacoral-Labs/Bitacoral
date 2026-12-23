import type { CSSProperties } from "react";
import logoDrawing from "../assets/logo-drawing.svg";
import logoOnBrand from "../assets/logo-on-brand.svg";
import { productName } from "../content/productName";

function OpeningLogo() {
  return (
    <span className="inline-flex items-center gap-2 text-2xl font-bold">
      <span className="opening-icon size-10">
        <img src={logoOnBrand} alt="" className="opening:hidden" />
        <img src={logoDrawing} alt="" className="hidden opening:block" />
      </span>
      <span className="sr-only">{productName}</span>
      <span aria-hidden="true">
        {[...productName].map((letter, index) => (
          <span
            key={index}
            style={{ "--letter-index": index } as CSSProperties}
            className="opening-letter opening:inline-block"
          >
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}

export default OpeningLogo;
