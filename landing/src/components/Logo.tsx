import logoOnBrand from "../assets/logo-on-brand.svg";
import logoOnLight from "../assets/logo-on-light.svg";
import { productName } from "../content/productName";

type LogoProps = {
  background: "brand" | "light";
};

const logoByBackground = {
  brand: logoOnBrand,
  light: logoOnLight,
};

function Logo({ background }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2 text-2xl font-bold">
      <img src={logoByBackground[background]} alt="" className="size-10" />
      {productName}
    </span>
  );
}

export default Logo;
