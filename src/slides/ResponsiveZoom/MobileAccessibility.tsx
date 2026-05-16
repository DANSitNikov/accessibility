import { Slide } from "@revealjs/react";

const MobileAccessibility = () => {
  return (
    <Slide>
      <h1 className="section-heading">Responsive &amp; Zoom</h1>
      <h2>Mobile Accessibility</h2>
      <p>
        Accessibility needs to hold up across screen sizes, touch devices, and
        orientation changes.
      </p>
      <ul>
        <li>avoid tiny controls and hidden navigation;</li>
        <li>prevent overlapping content and horizontal scroll;</li>
        <li>make layouts work in portrait and landscape.</li>
      </ul>
      <p>
        Responsive design improves usability for everyone, not only mobile
        users.
      </p>
    </Slide>
  );
};

export default MobileAccessibility;
