import React from 'react'
import { footerLinks } from '../constants'

const Footer = () => {
  return (
    <footer>
        <div className='info'>
            <p>More ways to shop: Find an Apple Store or other retailer near you.Or call 0000000XXXXX0000</p>
            <img src='/logo.svg' alt="Apple logo"/>
        </div>
        <hr/>

        <div className='links'>
        <p>Copyright &copy; 2026 Apple Inc. All Rights Reserved.</p>
        <ul>
            {footerLinks.map((link)=>(
                <li href={link.link} key={link.label}>{link.label}</li>
            ))}
        </ul>
        </div>
    </footer>
  )
}

export default Footer