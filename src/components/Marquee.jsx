import React from 'react'
// eslint-disable-next-line no-unused-vars
import {  motion } from 'motion/react'

function Marquee() {
    
const marqueeVariant = {
    animate: {
        x: ["100%", "-100%"],
        transition: {
            x: {
                duration: 2,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop",
                
            }
        }
    }
}

  return (
    <div className='relative w-full h-full overflow-hidden flex items-center'>
        <motion.div 
            className='absolute whitespace-nowrap flex' 
            variants={marqueeVariant} 
            animate="animate" >
            <img src="/logo-text.png" className='h-1/3 mx-8'/>
        </motion.div>
    </div>
  )
}

export default Marquee;