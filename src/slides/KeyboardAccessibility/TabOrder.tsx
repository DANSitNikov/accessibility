import { Slide } from "@revealjs/react";

const TabOrder = () => {
  return (
    <Slide>
      <h1 className="section-heading">Keyboard Accessibility</h1>
      <h2>Tab Order</h2>
      <p>
        Tab order determines how users move through the page using the keyboard.
      </p>
      <p>The order should:</p>
      <ul>
        <li>follow visual layout;</li>
        <li>be logical and predictable;</li>
        <li>avoid jumping randomly around the screen.</li>
      </ul>
      <p>
        Bad tab order creates confusion and makes navigation frustrating.
      </p>
    </Slide>
  );
};

export default TabOrder;
