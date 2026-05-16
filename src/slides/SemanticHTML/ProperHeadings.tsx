import { Code, Slide } from "@revealjs/react";

const ProperHeadings = () => {
  return (
    <Slide>
      <h1 className="section-heading">Semantic HTML</h1>
      <h2>Proper Headings</h2>
      <p>Headings create the structure of the page.</p>
      <p>Use:</p>
      <ul>
        <li>h1 for the main title;</li>
        <li>h2 for sections;</li>
        <li>h3 for subsections.</li>
      </ul>
      <p>Bad example:</p>
      <Code
        code={'<div class="big-title">Products</div>'}
        language="html"
        trim
      />
      <p>Good example:</p>
      <Code code="<h2>Products</h2>" language="html" trim />
    </Slide>
  );
};

export default ProperHeadings;
