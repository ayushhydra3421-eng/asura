import React from 'react';

const Projects = () => {
  return (
    <div id="projects" className="bg-light pt-5 pb-5">
      <div className="container">
        <h2 className="text-center mb-4">My Projects</h2>
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src="https://picsum.photos/id/1015/300/200" className="card-img-top" alt="Project 1" />
              <div className="card-body">
                <h5 className="card-title">E-commerce Website</h5>
                <p className="card-text">A full-featured e-commerce website built with the MERN stack. Users can browse products, add them to their cart, and complete the checkout process.</p>
                <a href="#!" className="btn btn-primary">Learn More</a>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src="https://picsum.photos/id/1016/300/200" className="card-img-top" alt="Project 2" />
              <div className="card-body">
                <h5 className="card-title">Task Management App</h5>
                <p className="card-text">A simple and intuitive task management application that allows users to create, track, and manage their daily tasks. Built with React and Firebase.</p>
                <a href="#!" className="btn btn-primary">Learn More</a>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src="https://picsum.photos/id/1018/300/200" className="card-img-top" alt="Project 3" />
              <div className="card-body">
                <h5 className="card-title">Personal Blog</h5>
                <p className="card-text">A personal blog platform where users can write and publish their own articles. Features a rich text editor and a comment section. Built with Next.js and GraphQL.</p>
                <a href="#!" className="btn btn-primary">Learn More</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
