import React from 'react'
import LastSection from '@/sections/LastSection'
import ContactHero from './components/Hero'
import BookingSection from './components/BookingSection'
import OfficeLocation from './components/OfficeLocation'
import SocialFeed from './components/SocialFeed'
import Header from '@/components/Header'
import ScrollReveal from '@/components/ScrollerMotion'

const page = () => {
  return (
    <div>
        <ScrollReveal><Header/></ScrollReveal>
        <ScrollReveal> <ContactHero/></ScrollReveal>
        <ScrollReveal><BookingSection/></ScrollReveal>
        <ScrollReveal><OfficeLocation/></ScrollReveal>
        <ScrollReveal> <SocialFeed/></ScrollReveal>
        <ScrollReveal> <LastSection/></ScrollReveal>
        
       
        
        
       
       
    </div>
  )
}

export default page