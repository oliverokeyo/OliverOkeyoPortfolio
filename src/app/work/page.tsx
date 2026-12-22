"use client"

import { motion } from "motion/react"
import React, { useState } from "react"

import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import type { Swiper as SwiperType } from "swiper"

import { BsArrowUpRight, BsGithub } from "react-icons/bs"

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import WorkSliderBtns from "@/components/WorkSliderBtns"

import Link from "next/link"
import Image from "next/image"



//TODO: add project images

const projects = [
  {
    num: "01",
    category: "frontend",
    title: "Project 1",
    description: ".",
    stack: [{ name: "Html5"}, {name: "Css 3"}, {name: "JavaScript"}],
    image: "/asset/work/thumb1.png",
    live: ".",
    github: ".",
  },
]


const Work = () => {
  const [project, setProject] = useState(projects[0])

  const handleSlideChannel = (swiper: SwiperType) => {
    //Get Current Slide Index
    const currentIndex = swiper.activeIndex
    //Update Project state based on current slide index
    setProject(projects[currentIndex]);
  }
  return (
    <motion.section
     initial={{ opacity: 0}}
     animate={{ 
      opacity: 1,
      transition: { delay: 2.4, duration: 0.4, ease: "easeIn"},
    }}
     className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0">
     
     <div className="container mx-auto">
      <div className="flex flex-col xl:flex-row xl:gap-[30px]">
        <div className="w-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
          <div className="flex flex-col gap-[30px] h-[50%]">
          {/* outline num */}
          <div className="text-8xl leading-none font-extrabold text-transparent text-outline">
            {project.num}
          </div>
          {/* project category */}
          <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-portfolio-accent transition-all duration-500 capitalize">
            {project.category} project
          </h2>
          {/*project description */}
          <p className="text-white/60">{project.description}</p>
          {/* stack */}
          <ul className="flex gap-4">
            {project.stack.map((item, index) => {
              return <li key={index} className="text-xl text-portfolio-accent">
                {item.name}
                {/* Removing the last Comma */}
                {index !== project.stack.length -1 && ","}
                </li>
            })}
          </ul>
          {/*border*/}
          <div className="border border-white/20"></div>
          {/*buttons*/}
          <div className="flex items-center gap-4">
            {/*Live Projects Button */}
            <TooltipProvider delay={100}>
              <Tooltip>
                <TooltipTrigger
                  render={<Link href={project.live} aria-label="Live project" />}
                  className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group"
                >
                  <BsArrowUpRight className="text-white text-3xl group-hover:text-portfolio-accent" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Live Projects</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            {/*Github Projects Button */}
            <TooltipProvider delay={100}>
              <Tooltip>
                <TooltipTrigger
                  render={<Link href={project.github} aria-label="GitHub repository" />}
                  className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group"
                >
                  <BsGithub className="text-white text-3xl group-hover:text-portfolio-accent" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Github Repository</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          </div>
        </div>
        <div className="w-full xl:w-[50%]">
          <Swiper spaceBetween={30} slidesPerView={1} className="xl:h-[520px] mb-12" onSlideChange={handleSlideChannel}>
            {projects.map((project, index)=>{
              return <SwiperSlide key = {index} className="w-full">
                <div className="h-[460px] relative group flex justify-center items-center bg-pink-50/20">
                {/* Overlay */}
                <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10"></div>
                {/* image */}
                <div className="relative w-full h-full">
                  <Image src={project.image} fill className="object-cover" alt={`${project.title} preview`} />
                </div>
                </div>
              </SwiperSlide>
            })}
            {/* Slider Button */}
            <WorkSliderBtns 
            containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-22px)] xl:bottom-0 z-20 w-full justify-between xl:w-max xl:justify-none"
            btnStyles="bg-portfolio-accent hover:bg-portfolio-accent-hover text-portfolio-primary text-[22px] w-[44px] flex justify-center items-center transition-all"
            iconStyles=""
            />
          </Swiper>
        </div>
      </div>
     </div>
    </motion.section>
  )
};

export default Work;