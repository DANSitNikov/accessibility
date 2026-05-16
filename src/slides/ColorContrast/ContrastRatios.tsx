import { Slide } from "@revealjs/react";

const ContrastRatios = () => {
  return (
    <Slide>
      <h1 className="section-heading">Color &amp; Contrast</h1>
      <h2>WCAG Contrast Ratios</h2>
      <p>
        Text needs enough contrast against its background to stay readable in
        real-world conditions.
      </p>
      <ul>
        <li>normal text: at least 4.5:1;</li>
        <li>large text: at least 3:1;</li>
        <li>
          low contrast affects users with low vision, color blindness, and
          poor screens.
        </li>
      </ul>
      <p>Check contrast with browser DevTools, Lighthouse, or contrast tools.</p>
    </Slide>
  );
};

export default ContrastRatios;
