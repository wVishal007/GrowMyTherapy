import React from 'react'
import BlogHero from './components/BlogHero'
import BlogList from './components/BlogList'
import ScrollReveal from '@/components/ScrollerMotion'
import Header from '@/components/Header'
import LastSection from '@/sections/LastSection'

export default function BlogPage() {
  return (
    <main>
      <ScrollReveal><Header /></ScrollReveal>
      <ScrollReveal><BlogHero /></ScrollReveal>
      <ScrollReveal><BlogList /></ScrollReveal>
      <ScrollReveal>  <LastSection /></ScrollReveal>




    </main>
  )
}