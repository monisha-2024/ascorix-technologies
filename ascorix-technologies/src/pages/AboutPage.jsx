
import About from "../components/About";
import BackButton from "../components/BackButton";

function AboutPage () {
  return (
    <>
      <div className="page-back-container">
        <BackButton />
      </div>

      <About />
    </>
  );
}

export default AboutPage;
