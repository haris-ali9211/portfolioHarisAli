import React from 'react'
import harisAli_CV from "../../assets/docs/HarisAli - Software Engineer.pdf";



const CTA = () => {
  return (
    <div className="cta">
       <a href={harisAli_CV} download className='btn' >Download CV</a>
         <a href="#contact" className='btn btn-primary'>Let's Talk</a>
   </div>
  )
}
export default CTA