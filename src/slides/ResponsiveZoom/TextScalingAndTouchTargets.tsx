import { Slide } from "@revealjs/react";

const TextScalingAndTouchTargets = () => {
  return (
    <Slide>
      <h1 className="section-heading">Responsive &amp; Zoom</h1>
      <h2>Text Scaling &amp; Touch Targets</h2>
      <p>
        Users should be able to zoom and increase text size without breaking the
        interface.
      </p>
      <ul>
        <li>test layouts up to 200% zoom;</li>
        <li>avoid fixed heights around text-heavy content;</li>
        <li>make buttons and links comfortably tappable;</li>
        <li>leave enough spacing between interactive controls.</li>
      </ul>
      <p>
        Content should remain readable, reachable, and usable after scaling.
      </p>
    </Slide>
  );
};

export default TextScalingAndTouchTargets;
