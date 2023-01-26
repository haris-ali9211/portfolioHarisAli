import React from 'react'
import './footer.css'
import { FiTwitter } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'


const footer = () => {
  return (
    <>
      <footer>
        <a href="#" className="footer_logo"> HARIS ALI <span className="wave">👋🏼</span> </a>
        <ul className='permalinks'>
          <li><a href="#"> Home </a></li>
          <li><a href="#about"> About </a></li>
          <li><a href="#experience">Experience </a></li>
          <li><a href="#portfolio">Portfolio </a></li>
          <li><a href="#contact"> Contact </a></li>
        </ul>
        <div className="footer_socials">
          <a target="_blank" href="https://github.com/haris-ali9211"><FaGithub /></a>
          <a target="_blank" href="https://github.com/haris-ali9211"><FaLinkedinIn /></a>
          <a target="_blank" href="https://twitter.com/hariss_ali9211"><FiTwitter /></a>
        </div>

        <div className="footer_copyright">
          <small>&copy; Haris Ali TechYard enterprises. All rights reserved.</small>
        </div>
      </footer>
    </>
  )
}

export default footer