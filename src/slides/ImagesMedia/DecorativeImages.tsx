import { Code, Slide } from "@revealjs/react";

const DecorativeImages = () => {
  return (
    <Slide>
      <h1 className="section-heading">Images &amp; Media</h1>
      <h2>Decorative Images</h2>
      <p>
        Decorative images add visual style but do not communicate meaningful
        content.
      </p>
      <Code code={'<img src="decoration.svg" alt="" />'} language="html" trim />
      <ul>
        <li>empty alt text tells screen readers to skip it;</li>
        <li>
          use this for backgrounds, separators, and purely visual icons;
        </li>
        <li>not every image needs a description.</li>
      </ul>
    </Slide>
  );
};

export default DecorativeImages;
