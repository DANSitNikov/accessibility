import { Slide } from "@revealjs/react";

const WhyItMatters = () => {
  return (
    <Slide>
      <h1 className="section-heading">What Accessibility Is</h1>
      <h2>Why It Matters</h2>
      <p>Accessibility improves usability for everyone.</p>
      <p>Examples:</p>
      <ul>
        <li>captions help users in noisy environments;</li>
        <li>keyboard navigation helps power users;</li>
        <li>proper contrast improves readability outdoors;</li>
        <li>semantic HTML improves SEO and maintainability.</li>
      </ul>
    </Slide>
  );
};

export default WhyItMatters;
