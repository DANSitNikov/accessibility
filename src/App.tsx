import { Deck } from "@revealjs/react";
import "reveal.js/reveal.css";
import "reveal.js/theme/black.css";
import ColorContrast from "./slides/ColorContrast";
import Conclusion from "./slides/Conclusion";
import ImagesMedia from "./slides/ImagesMedia";
import KeyboardAccessibility from "./slides/KeyboardAccessibility";
import MainTitle from "./slides/MainTitle";
import ResponsiveZoom from "./slides/ResponsiveZoom";
import ScreenReaders from "./slides/ScreenReaders";
import SemanticHTML from "./slides/SemanticHTML";
import TestingAccessibility from "./slides/TestingAccessibility";
import WhatAccessibilityIs from "./slides/WhatAccessibilityIs";

function App() {
  return (
    <div className="h-dvh">
      <Deck>
        <MainTitle />
        <WhatAccessibilityIs />
        <SemanticHTML />
        <KeyboardAccessibility />
        <ScreenReaders />
        <ColorContrast />
        <ImagesMedia />
        <ResponsiveZoom />
        <TestingAccessibility />
        <Conclusion />
      </Deck>
    </div>
  );
}

export default App;
