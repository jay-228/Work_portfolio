// components/Hero.js
import React from "react";
import { Link } from "react-scroll";
import "./Hero.css";

// ⭐ Import your local image
import avatarImg from "../assests/projects/pngwing.com.png";
// Adjust the path if your folder is different

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT SIDE - CONTENT */}
          <div className="col-lg-6">
            <div className="hero-content scroll-animate">
              <h6 className="hero-subtitle">Hello, I'm</h6>
              <h1 className="hero-title">
                <span className="gradient-text">Prachi Rana</span>
              </h1>
              <h2 className="hero-role">Entry-Level UI/UX Designer</h2>

              <p className="hero-description">
                I am a fresher UI/UX Designer who loves creating clean,
                user-friendly and visually appealing digital experiences.
              </p>

              <div className="hero-buttons">
                <Link
                  to="projects"
                  smooth={true}
                  duration={500}
                  className="btn btn-primary"
                >
                  View My Work
                </Link>
                <Link
                  to="contact"
                  smooth={true}
                  duration={500}
                  className="btn btn-outline"
                >
                  Contact Me
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - AVATAR */}
          <div className="col-lg-6">
            <div className="hero-image scroll-animate slide-right">
              <div className="image-container">

                {/* FLOATING SHAPES */}
                <div className="floating-shape shape-1"></div>
                <div className="floating-shape shape-2"></div>
                <div className="floating-shape shape-3"></div>

                {/* AVATAR CIRCLE */}
                <div className="avatar-circle">
                  {/* LOCAL IMAGE */}
                  <img
                    src={avatarImg}
                    alt="Prachi Rana - UI/UX Designer"
                    className="avatar-img"
                  />
                  {/* ONLINE DOT */}
                  <span className="online-dot"></span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* BACKGROUND ELEMENTS */}
      <div className="hero-bg-elements">
        <div className="bg-element el-1"></div>
        <div className="bg-element el-2"></div>
        <div className="bg-element el-3"></div>
        <div className="bg-element el-4"></div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <p>Scroll Down</p>
      </div>
    </section>
  );
};

export default Hero;
