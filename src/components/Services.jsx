import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from "motion/react"

const Services = () => {

    const ServicesData = [
        {
            title : 'Advertising',
            description : "We turn bold ideas into powerfull digital solution that connect, engage...",
            icon : assets.ads_icon
        },
        {
            title : 'Content Marketing',
            description : "We help you to execute your plan and deliver results.",
            icon : assets.marketing_icon
        },
        {
            title : 'Content Writing',
            description : "We help yout a marketing Strategy that drives results",
            icon : assets.content_icon
        },
        {
            title : 'Social Media',
            description : "We help you build a strong media power presence with your audience.",
            icon : assets.social_icon
        }
    ]
  return (
    <motion.div 
    intial ="hidden"
    whileInView="visible"
    viewport={{once:true}}
    transition={{staggerChildren : 0.2}}

     id="services" className=' relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
        <img src={assets.bgImage2} alt=""  className='absolute -top-110 -left-70 -z-10 dark:hidden'/>
        <Title title='how can we help?' desc='from strategy to executes , we craft digital solutions that move your bussiness forword .'/>

        <div className='flex flec-col md:grid grid-cols-2'> 
            {ServicesData.map((service,index)=>(
                <ServiceCard key={index} service={service} index={index} />
            ))}
        </div>

        
    </motion.div>
  )
}

export default Services
