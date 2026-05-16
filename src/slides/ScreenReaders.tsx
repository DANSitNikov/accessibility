import { Code, Slide } from "@revealjs/react";

const ScreenReaders = () => {
  return (
    <>
      <Slide>
        <h1 className="section-heading">Screen Readers &amp; ARIA</h1>
        <h2>Screen Readers &amp; Accessible Names</h2>
        <p>
          Screen readers expose page structure, controls, and text alternatives
          so users can navigate without relying on vision.
        </p>
        <div className="grid grid-cols-2 gap-8 text-left">
          <div>
            <h3>They rely on:</h3>
            <ul>
              <li>headings and landmarks;</li>
              <li>buttons, links, and forms;</li>
              <li>semantic HTML structure;</li>
              <li>clear accessible names.</li>
            </ul>
          </div>
          <div>
            <h3>Names can come from:</h3>
            <ul>
              <li>visible text;</li>
              <li>aria-label;</li>
              <li>aria-labelledby.</li>
            </ul>
            <p>Example:</p>
            <Code
              code={'<button aria-label="Close menu">&times;</button>'}
              language="html"
              trim
            />
          </div>
        </div>
      </Slide>
      <Slide>
        <h1 className="section-heading">Screen Readers &amp; ARIA</h1>
        <h2>ARIA: Use Only When Needed</h2>
        <p>
          ARIA adds accessibility information when native HTML is not enough.
        </p>
        <blockquote>
          <p>"No ARIA is better than bad ARIA."</p>
        </blockquote>
        <div className="grid grid-cols-2 gap-8 text-left">
          <div>
            <h3>Prefer native HTML</h3>
            <p>Bad:</p>
            <Code code={'<div role="button">Save</div>'} language="html" trim />
            <p>Better:</p>
            <Code code="<button>Save</button>" language="html" trim />
          </div>
          <div>
            <h3>Useful ARIA patterns</h3>
            <ul>
              <li>roles: dialog, navigation, alert, tab;</li>
              <li>live regions for dynamic updates;</li>
              <li>dialogs with labels, focus trap, and Escape support.</li>
            </ul>
            <Code
              code={`<div aria-live="polite">
  Message sent successfully
</div>`}
              language="html"
              trim
            />
          </div>
        </div>
      </Slide>
    </>
  );
};

export default ScreenReaders;
