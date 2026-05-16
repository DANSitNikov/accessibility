import { Code, Slide } from "@revealjs/react";

const FocusStates = () => {
  return (
    <Slide>
      <h1 className="section-heading">Keyboard Accessibility</h1>
      <h2>Focus States</h2>
      <p>
        Focus indicates which element is currently active during keyboard
        navigation.
      </p>
      <p>Browsers provide focus styles by default.</p>
      <p>Bad practice:</p>
      <Code code="outline: none;" language="css" trim />
      <p>
        Removing focus indicators makes keyboard navigation extremely difficult.
      </p>
    </Slide>
  );
};

export default FocusStates;
