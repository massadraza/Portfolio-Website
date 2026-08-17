import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="about-header">
        <div className="about-photo">
          <Image src="/headshot.jpg" alt="Massad Raza" width={112} height={112} />
        </div>
        <div>
          <p className="section-eyebrow">About</p>
          <h2>Why turfgrass pathology, of all things</h2>
        </div>
      </div>
      <p className="about-text">
        I&rsquo;m a Computer Science and Data Science student at Rutgers. Most of my
        classmates&rsquo; portfolio projects are recommendation engines or chatbots — mine
        is a disease-outbreak model for golf courses, because that&rsquo;s the lab that took
        a chance on a sophomore who could code and wanted to work on something that
        mattered to a real person&rsquo;s job. Turf managers make spray/no-spray calls that
        cost real money and affect real turf; getting them a few days&rsquo; more warning
        turned out to be a genuinely interesting systems problem, not just an ML exercise.
      </p>
      <p className="about-text">
        Outside of that, I work across the stack — Python for data/ML, TypeScript and
        React for interfaces, LangGraph/LangChain when a project needs an actual pipeline
        instead of a single model call. I like finishing things enough to put them in
        front of people, which is most of why this site works the way it does.
      </p>
      <div className="about-edu">
        <h4>Rutgers University</h4>
        <p className="about-edu-sub">B.S. Computer Science and Data Science — Expected May 2028</p>
        <p className="about-edu-meta">
          <b>GPA</b> 3.82 &nbsp;·&nbsp; <b>Dean&rsquo;s List</b> Fall 2025, Spring 2026
          <br />
          <b>Coursework</b> Object-Oriented Programming, Calculus, Data Structures &amp;
          Algorithms, Discrete Mathematics, Linear Algebra, Probability &amp; Statistics,
          Computer Architecture
        </p>
      </div>
    </section>
  );
}
