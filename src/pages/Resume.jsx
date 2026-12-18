export default function Resume() {
  const getResumeUrl = (filename) =>
    new URL(
      `assets/${encodeURIComponent(filename)}`,
      `${window.location.origin}${import.meta.env.BASE_URL}`
    ).toString();

  const gameResumeUrl = getResumeUrl("game_programming_resume.pdf");
  const softwareResumeUrl = getResumeUrl("SWE_Resume.pdf");

  return (
    <div className="resume-page">
      <p className="kicker">Resume</p>
      <h1>Resume</h1>
      <section className="resume-section">
        <h2>Game Programming</h2>
        <div className="resume-frame">
          <iframe
            title="RJ-06 game programming resume"
            src={gameResumeUrl}
            type="application/pdf"
          />
        </div>
        <p className="resume-fallback">
          <a href={gameResumeUrl} target="_blank" rel="noreferrer">
            Open the game programming resume PDF in a new tab
          </a>
        </p>
      </section>
      <section className="resume-section">
        <h2>Software Engineering</h2>
        <div className="resume-frame">
          <iframe
            title="RJ-06 software engineering resume"
            src={softwareResumeUrl}
            type="application/pdf"
          />
        </div>
        <p className="resume-fallback">
          <a href={softwareResumeUrl} target="_blank" rel="noreferrer">
            Open the software engineering resume PDF in a new tab
          </a>
        </p>
      </section>
    </div>
  );
}
