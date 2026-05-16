import { Code, Slide } from "@revealjs/react";

const AltText = () => {
  return (
    <Slide>
      <h1 className="section-heading">Images &amp; Media</h1>
      <h2>Alt Text</h2>
      <p>
        Alternative text describes meaningful images for screen readers and
        when images cannot load.
      </p>
      <Code
        code={'<img src="bike.jpg" alt="Cyclist riding in the mountains" />'}
        language="html"
        trim
      />
      <ul>
        <li>describe the meaningful content;</li>
        <li>keep it concise;</li>
        <li>include context when it matters.</li>
      </ul>
      <p>Bad:</p>
      <Code code={'alt="image"'} language="html" trim />
    </Slide>
  );
};

export default AltText;
