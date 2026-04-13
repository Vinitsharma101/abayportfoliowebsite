import "./styles/Career.css";

const Career = () => {
  return (
  <div className="career-section section-container">
    <div className="career-container">
      <h2>
        My career <span>&</span>
        <br /> experience
      </h2>

      <div className="career-info">
        <div className="career-timeline">
          <div className="career-dot"></div>
        </div>

        {/* FLASH ME DIGITAL */}
        <div className="career-info-box">
          <div className="career-info-in">
            <div className="career-role">
              <h4>Video Editor & Graphic Designer</h4>
              <h5>Flash Me Digital</h5>
            </div>
            <h3>2021</h3>
          </div>
          <p>
            Worked on video editing and graphic design projects including social
            media content, promotional videos, and branding creatives. Built
            strong foundation in editing and visual storytelling.
          </p>
        </div>

        {/* RAMSA ADVERTISING */}
        <div className="career-info-box">
          <div className="career-info-in">
            <div className="career-role">
              <h4>Video Editor, Graphic Designer & Motion Artist</h4>
              <h5>Ramsa Advertising Media</h5>
            </div>
            <h3>2022 - 24</h3>
          </div>
          <p>
            Created high-quality advertisements, motion graphics, and marketing
            visuals. Collaborated with teams to deliver engaging content for
            clients and campaigns.
          </p>
        </div>

        {/* CURRENT */}
        <div className="career-info-box">
          <div className="career-info-in">
            <div className="career-role">
              <h4>Freelance Video Editor & Designer</h4>
              <h5>Self-Employed</h5>
            </div>
            <h3>NOW</h3>
          </div>
          <p>
            Currently working as a freelance creator, focusing on video editing,
            motion graphics, and graphic design while continuously improving
            skills and exploring new creative trends.
          </p>
        </div>
      </div>
    </div>
  </div>
);
};

export default Career;
