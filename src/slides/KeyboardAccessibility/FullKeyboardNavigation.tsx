import { Slide } from "@revealjs/react";

const FullKeyboardNavigation = () => {
  return (
    <Slide>
      <h1 className="section-heading">Keyboard Accessibility</h1>
      <h2>Full Keyboard Navigation</h2>
      <p>Many users navigate websites using only a keyboard.</p>
      <p>A user should be able to:</p>
      <ul>
        <li>open menus;</li>
        <li>navigate forms;</li>
        <li>activate buttons;</li>
        <li>close dialogs;</li>
        <li>move through interactive elements.</li>
      </ul>
      <p>Important keys:</p>
      <ul>
        <li>Tab - move forward;</li>
        <li>Shift + Tab - move backward;</li>
        <li>Enter / Space - activate controls;</li>
        <li>Escape - close dialogs or menus.</li>
      </ul>
    </Slide>
  );
};

export default FullKeyboardNavigation;
