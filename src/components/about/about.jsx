import React from "react";
import "./about.css";
import me_ from "../../assets/image/me.png";
import { FiAward } from "react-icons/fi";
import { FiUsers } from "react-icons/fi";
import { VscFolderActive } from "react-icons/vsc";
import CountUp from "react-countup";
import { Fade } from "react-reveal";

const about = () => {
  return (
    <>
      <section id="about" className="container about">
        {/* About Start */}
        <h5>Get To Know</h5>
        <h2>About me</h2>
        <div className="about-container">
          {/* My image div  */}

          {/* <div className="about-me">
        <div className="about-me-image" >
          <img src={me_} alt='About Image'/>
        </div>
        </div> */}
          <Fade left>
            <div className="container-port">
              <div className="parent box"></div>
              <div className="child box">
                <img className="child-img" src={me_} alt="About Image" />
              </div>
            </div>
          </Fade>

          {/* My details div  */}
          <Fade right cascade>
            <div className="about-content">
              <p>
                I am a self-taught web and mobile app developer with a strong eye for innovative design and a keen
                understanding of techniques geared toward optimum user experience. I am enthusiastic about blockchain and
                dapp development, and have spent the last 6 months actively learning and building in this field. My passion and
                dedication to blockchain technology have grown during this time, and I am excited to continue learning and
                applying my knowledge to real-world projects.
              </p>

              <Fade bottom cascade delay={500}>
                <div
                  className="about-cards"
                  style={{ flexDirection: "row", justifyContent: "center" }}
                >
                  <div className="about-card">
                    <FiAward className="about-icon" />
                    <h5>Experience</h5>
                    <small>
                      <CountUp end={1} redraw={true} />+ Years working
                    </small>
                  </div>

                  <div className="about-card">
                    <VscFolderActive className="about-icon" />
                    <h5>Projects</h5>
                    <small>
                      <CountUp end={10} />+ Completed
                    </small>
                  </div>
                </div>
              </Fade>

              <a href="#contact" className="btn btn-primary">
                Let's Talk
              </a>
            </div>
          </Fade>
        </div>
      </section>
    </>
  );
};

export default about;
