import { motion } from 'framer-motion';
import { SectionWrapper } from '../hoc';
import { technologies } from '../constants';
import { styles } from '../styles';
import { fadeIn, textVariant } from '../utils/motion';

const Tech = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubTextLight}>My skills</p>
      <h2 className={styles.sectionHeadTextLight}>Technologies.</h2>
    </motion.div>

    <div className="flex flex-wrap justify-center gap-6 sm:gap-8 mt-14">
      {technologies.map((tech, index) => (
        <motion.div
          key={tech.name}
          variants={fadeIn('up', 'spring', index * 0.04, 0.6)}
          className="group flex flex-col items-center gap-3">
          <div
            className="sm:w-24 sm:h-24 w-20 h-20 rounded-full bg-[#f4f4f6]
            flex items-center justify-center shadow-[0_0_0_6px_rgba(244,244,246,0.08)]
            group-hover:-translate-y-2 group-hover:shadow-[0_0_0_8px_rgba(244,244,246,0.18)]
            transition duration-300">
            <img
              src={tech.icon}
              alt={tech.name}
              loading="lazy"
              className="w-1/2 h-1/2 object-contain"
            />
          </div>
          <span className="text-taupe text-[13px] font-poppins tracking-wide">
            {tech.name}
          </span>
        </motion.div>
      ))}
    </div>
  </>
);

export default SectionWrapper(Tech, 'skills');
