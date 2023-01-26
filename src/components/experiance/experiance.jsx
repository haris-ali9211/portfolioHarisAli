import React from 'react'
import './experience.css'
import Progressbar from './progress_bar';
import { GrMysql,GrNode } from 'react-icons/gr'
import { SiFirebase, SiEthereum,SiSolidity,SiRedux,SiMaterialui,SiChartdotjs,SiReact,SiBootstrap,SiMongodb } from 'react-icons/si'



import { Fade } from 'react-reveal';

const experience = () => {
  return (
    <>
      <section id='experience'>
        <h5>What Skills I Have</h5>
        <h2>My Experience </h2>

        <div className="container experience_container">

          {/* FRONTEND */}
          <div className="experience_frontend">
            <h3>Frontend Development</h3>
            <div className="experience_content">


              <article className='experience_details'>
                <div><div className="box">
                  <SiReact className='experience_details_icon' />

                  <h4>React</h4>
                </div>
                  <Progressbar level="75" />
                </div>
              </article>

              <article className='experience_details'>
                <div><div className="box">
                  <SiReact className='experience_details_icon' />

                  <h4>React Native</h4>
                </div>
                  <Progressbar level="65" />
                </div>
              </article>

              <article className='experience_details'>
                <div>
                  <div className='box'>
                    <SiRedux className='experience_details_icon' />
                    <h4>ReduxToolkit</h4>
                  </div>
                  <Progressbar level="70" />
                </div>
              </article>



              <article className='experience_details'>
                <div>
                  <div className="box">
                    <SiMaterialui className='experience_details_icon' />
                    <h4>Material UI</h4>
                  </div>
                  <Progressbar level="60" />
                </div>
              </article>



              <article className='experience_details'>
                <div>
                  <div className="box">
                    <SiChartdotjs className='experience_details_icon' />

                    <h4>Char Js</h4>
                  </div>
                  <Progressbar level="80" />
                </div>
              </article>

              <article className='experience_details'>
                <div>
                  <div className="box">
                    <SiBootstrap className='experience_details_icon' />

                    <h4>Bootstrap</h4>
                  </div>
                  <Progressbar level="85" />
                </div>
              </article>


            </div>
          </div>


          <div className="experience_backend">
            <h3>Backend Development</h3>
            <div className="experience_content">

              <article className='experience_details'>
                <div>
                  <div className='box'>
                    <GrNode className='experience_details_icon' />
                    <h4>Node JS</h4>
                  </div>
                  <Progressbar level="65" />
                </div>
              </article>

              <article className='experience_details'>
                <div>
                  <div className='box'>
                    <SiMongodb className='experience_details_icon' />
                    <h4>MongoDB</h4>
                  </div>
                  <Progressbar level="50" />
                </div>
              </article>

              <article className='experience_details'>
                <div>
                  <div className="box">
                    <SiFirebase className='experience_details_icon' />
                    <h4>Firebase</h4>
                  </div>
                  <Progressbar level="70" />
                </div>
              </article>

              <article className='experience_details'>
                <div>
                  <div className='box'>
                    <SiSolidity className='experience_details_icon' />
                    <h4>Solidity</h4>
                  </div>
                  <Progressbar level="65" />
                </div>
              </article>



              <article className='experience_details'>
                <div>
                  <div className="box">
                    <GrMysql className='experience_details_icon' />

                    <h4>SQL</h4>
                  </div>
                  <Progressbar level="50" />
                </div>
              </article>


              <article className='experience_details'>
                <div>
                  <div className="box">
                    <SiEthereum className='experience_details_icon' />

                    <h4>Ether Js</h4>
                  </div>
                  <Progressbar level="40" />
                </div>
              </article>


            </div>
          </div>
        </div>
      </section>

    </>
  )
}

export default experience