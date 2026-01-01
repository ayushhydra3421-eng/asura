import React from 'react';

const About = () => {
  return (
    <div id="about" className="container mt-5 mb-5 pt-5">
      <h2 className="text-center mb-4">About Me</h2>
      <div className="row">
        <div className="col-md-4 text-center">
          <img src="https://picsum.photos/seed/picsum/150/150" className="img-fluid rounded-circle mb-3" alt="Placeholder" />
        </div>
        <div className="col-md-8">
          <p>
            I am a passionate and creative developer with a strong foundation in web technologies. I enjoy building user-friendly and efficient applications that solve real-world problems. My goal is to continuously learn and grow as a developer, and to contribute to exciting and innovative projects.
          </p>
          <p>
            With a keen eye for detail and a dedication to quality, I strive to deliver high-quality code that is both maintainable and scalable. I am a strong believer in the power of collaboration and am always eager to work with others to create amazing things.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
