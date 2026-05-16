import { Slide } from "@revealjs/react";

const AutomatedTesting = () => {
  return (
    <Slide>
      <h1 className="section-heading">Testing Accessibility</h1>
      <h2>Automated Testing</h2>
      <p>
        Tools like Lighthouse and axe DevTools quickly catch many common
        accessibility issues.
      </p>
      <ul>
        <li>color contrast and missing labels;</li>
        <li>heading structure and image alt text;</li>
        <li>ARIA mistakes with explanations and WCAG references.</li>
      </ul>
      <p>
        Automated checks are fast and useful in development, review, and QA.
      </p>
      <p>
        They are not enough on their own: some issues require human testing.
      </p>
    </Slide>
  );
};

export default AutomatedTesting;
