import { Slide } from "@revealjs/react";

const CaptionsAndTranscripts = () => {
  return (
    <Slide>
      <h1 className="section-heading">Images &amp; Media</h1>
      <h2>Captions &amp; Transcripts</h2>
      <p>
        Captions and transcripts make audio and video content usable without
        sound.
      </p>
      <ul>
        <li>captions should match spoken content accurately;</li>
        <li>
          transcripts provide a searchable text version of media;
        </li>
        <li>
          both help users with hearing impairments, noisy environments, and
          translation.
        </li>
      </ul>
      <p>
        Text alternatives improve access to media content for many users.
      </p>
    </Slide>
  );
};

export default CaptionsAndTranscripts;
