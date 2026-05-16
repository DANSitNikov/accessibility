import { Slide } from "@revealjs/react";

const KeyTakeaways = () => {
  return (
    <Slide>
      <h1 className="section-heading">Conclusion</h1>
      <h2>Accessibility Improves UX for Everyone</h2>
      <p>
        Accessible interfaces are usually easier to navigate, understand, and
        use across devices.
      </p>
      <ul>
        <li>
          start with semantic HTML: buttons, headings, labels, and landmarks;
        </li>
        <li>
          design for real interaction: keyboard, focus, contrast, zoom, and
          media alternatives;
        </li>
        <li>
          treat accessibility as a continuous part of design, development,
          testing, and maintenance.
        </li>
      </ul>
      <p>
        Good accessibility is not a checkbox. It is good product quality.
      </p>
    </Slide>
  );
};

export default KeyTakeaways;
