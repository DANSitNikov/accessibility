import { Slide } from "@revealjs/react";

const ManualTesting = () => {
  return (
    <Slide>
      <h1 className="section-heading">Testing Accessibility</h1>
      <h2>Manual Testing</h2>
      <p>
        Keyboard-only and screen reader testing reveal problems automated tools
        often miss.
      </p>
      <ul>
        <li>can every control be reached and activated?</li>
        <li>is focus visible and navigation logical?</li>
        <li>can dialogs and menus be closed?</li>
        <li>
          are headings, buttons, forms, and landmarks announced clearly?
        </li>
      </ul>
      <p>
        Start with keyboard testing, then verify key flows with VoiceOver, NVDA,
        or JAWS.
      </p>
    </Slide>
  );
};

export default ManualTesting;
