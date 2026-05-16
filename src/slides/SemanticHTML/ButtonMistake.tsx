import { Code, Slide } from "@revealjs/react";

const ButtonMistake = () => {
  return (
    <Slide>
      <h1 className="section-heading">Semantic HTML</h1>
      <h2>Button Mistake</h2>
      <p>Bad:</p>
      <Code code="<div onClick={handleClick}>Save</div>" language="html" trim />
      <p>Problems:</p>
      <ul>
        <li>not keyboard accessible;</li>
        <li>no focus behavior;</li>
        <li>screen readers do not identify it as a button.</li>
      </ul>
      <p>Good:</p>
      <Code
        code="<button onClick={handleClick}>Save</button>"
        language="html"
        trim
      />
    </Slide>
  );
};

export default ButtonMistake;
