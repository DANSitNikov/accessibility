import { Code, Slide } from "@revealjs/react";

const BetterFocusStates = () => {
  return (
    <Slide>
      <h1 className="section-heading">Keyboard Accessibility</h1>
      <h2>Better Focus States</h2>
      <p>Good focus states should be visible, consistent, and high contrast.</p>
      <Code
        code={`button:focus-visible {
  outline: 2px solid blue;
}`}
        language="css"
        trim
      />
      <ul>
        <li>be clearly visible;</li>
        <li>have enough contrast;</li>
        <li>work consistently across the application.</li>
      </ul>
    </Slide>
  );
};

export default BetterFocusStates;
