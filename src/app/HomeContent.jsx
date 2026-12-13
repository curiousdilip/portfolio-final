"use client"
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  const [title, setTitle] = useState('Developer');

  useEffect(() => {
    const titles = ['Designer', 'Instructor', 'Developer'];
    let i = 0;

    setInterval(() => {
      setTitle(titles[i]);
      i = i === titles.length - 1 ? 0 : i + 1;
    }, 3000);
  }, []);

  return (
    <>
      <div className='container'>
        <div className='hero'>
          <motion.h1
            className='hero__heading'
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1,
              ease: 'anticipate',
            }}>
            {title}
          </motion.h1>

          <div className='hero__line'></div>

          <div className='hero__info'>
            <motion.p
              className='hero__text'
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                ease: 'anticipate',
              }}>
                Hi, I'm Dilip Kumar, a web developer based in
            Delhi, India. I help businesses, NGOs, startups,
            and organizations build professional websites
            that improve their online presence and generate
            results.
            </motion.p>
            <motion.p
              className='hero__text'
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                delay: 0.225,
                ease: 'anticipate',
              }}>
              I specialize in WordPress, Elementor, React,
            Next.js, and custom website development.
            From business websites to custom web applications,
            I focus on performance, responsive design,
            and great user experiences.
            </motion.p>
          </div>
        </div>
      </div>
    </>
  );
}
