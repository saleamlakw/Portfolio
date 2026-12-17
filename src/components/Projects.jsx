import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '../hoc';
import { styles } from '../styles';
import { Icon } from '../assets';
import { projects } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';

const ProjectCard = ({
  id,
  name,
  date,
  description,
  tags,
  gradient,
  image,
  repo,
  demo,
  index,
  active,
  handleClick,
}) => {
  const isActive = active === id;
  const link = demo || repo;

  return (
    <motion.div
      variants={fadeIn('right', 'spring', index * 0.3, 0.75)}
      className={`relative ${
        isActive ? 'lg:flex-[5] flex-auto' : 'lg:flex-[0.55] h-[96px] lg:h-auto'
      } flex flex-col lg:min-w-[110px] cursor-pointer card-shadow
      transition-[flex] duration-500 ease-out overflow-hidden rounded-[24px]
      bg-gradient-to-br ${gradient}`}
      onClick={() => handleClick(id)}>
      {!isActive ? (
        <>
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover scale-110 grayscale"
          />
          <div className="absolute inset-0 bg-black/60 hover:bg-black/40 transition" />
          <h3
            className="absolute inset-0 m-auto h-fit text-center lg:inset-auto lg:bottom-[6rem] lg:left-1/2
            lg:-translate-x-1/2 lg:rotate-[-90deg] font-extrabold font-beckman uppercase whitespace-nowrap
            sm:text-[24px] text-[18px] text-timberWolf tracking-[1px] leading-none pointer-events-none">
            {name}
          </h3>
        </>
      ) : (
        <>
          <div className="relative w-full aspect-video bg-black overflow-hidden">
            <img
              src={image}
              alt={`${name} preview`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 flex flex-col sm:px-7 px-5 sm:py-6 py-5 bg-[#141414]">
            {date && (
              <p className="text-taupe font-poppins text-[12px] tracking-[2px] uppercase">
                {date}
              </p>
            )}
            <h2 className="font-bold sm:text-[28px] text-[22px] text-timberWolf uppercase font-beckman">
              {name}
            </h2>
            <p
              className="text-silver sm:text-[14px] text-[12px] max-w-3xl
              sm:leading-[23px] leading-[18px] font-poppins tracking-[0.3px] mt-1">
              {description}
            </p>
            <div className="mt-auto pt-4 flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[12px] font-poppins text-timberWolf px-3 py-1 rounded-full glassmorphism">
                  #{tag}
                </span>
              ))}
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="ml-auto flex items-center gap-2 sm:text-[15px] text-[13px]
                  text-timberWolf font-bold font-beckman py-2.5 px-4 rounded-[10px] glassmorphism
                  hover:bg-battleGray hover:text-eerieBlack transition duration-200">
                  {demo ? (
                    <>
                      LIVE DEMO <Icon name="external" className="w-5 h-5" />
                    </>
                  ) : (
                    <>
                      GITHUB <Icon name="github" className="w-5 h-5" />
                    </>
                  )}
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
};

const Projects = () => {
  const [active, setActive] = useState('project-1');

  return (
    <div className="-mt-[6rem]">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Case Studies</p>
        <h2 className={styles.sectionHeadTextLight}>Projects.</h2>
      </motion.div>


      <div className={`${styles.innerWidth} mx-auto flex flex-col`}>
        <div className="mt-[40px] flex lg:flex-row flex-col gap-4">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              index={index}
              {...project}
              active={active}
              handleClick={setActive}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Projects, 'projects');
