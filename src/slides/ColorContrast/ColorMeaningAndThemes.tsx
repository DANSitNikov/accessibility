import { Slide } from "@revealjs/react";

const ColorMeaningAndThemes = () => {
  return (
    <Slide>
      <h1 className="section-heading">Color &amp; Contrast</h1>
      <h2>Color Cannot Carry Meaning Alone</h2>
      <p>
        Color helps, but users need another signal when color is hard to see or
        unavailable.
      </p>
      <ul>
        <li>pair errors with text, icons, or labels;</li>
        <li>avoid charts distinguished only by color;</li>
        <li>
          keep focus states, borders, and disabled states readable in dark mode.
        </li>
      </ul>
      <p>
        Accessibility should remain consistent across light and dark themes.
      </p>
    </Slide>
  );
};

export default ColorMeaningAndThemes;
