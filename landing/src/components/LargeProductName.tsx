import { productName } from "../content/productName";

function LargeProductName() {
  return (
    <p
      aria-hidden="true"
      className="mt-18 translate-y-[18%] text-[min(300px,21vw)] leading-[0.8] font-extrabold tracking-[-0.053em] whitespace-nowrap text-brand-subtle/14 select-none"
    >
      {productName}
    </p>
  );
}

export default LargeProductName;
