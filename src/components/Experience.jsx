import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import { motion } from 'framer-motion';
import 'react-vertical-timeline-component/style.min.css';
import { styles } from '../styles';
import { devExperiences, aiExperiences, leadershipExperiences } from '../constants';
import { SectionWrapper } from '../hoc';
import { textVariant } from '../utils/motion';

const cardStyle = {
  background: '#eaeaec',
  color: '#292929',
  boxShadow:
    'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
};

const ExperienceCard = ({ experience }) => (
  <VerticalTimelineElement
    contentStyle={cardStyle}
    contentArrowStyle={{ borderRight: '7px solid #232631' }}
    date={
      <div>
        <h3 className="text-dim text-[18px] font-bold font-beckman">
          {experience.date}
        </h3>
        <p className="text-taupe text-[14px] font-poppins">{experience.location}</p>
      </div>
    }
    iconStyle={{ background: experience.logoBg ?? '#333333', overflow: 'hidden' }}
    icon={
      experience.logo ? (
        <div className="flex justify-center items-center w-full h-full">
          <img
            src={experience.logo}
            alt={`${experience.company_name} logo`}
            className={experience.logoFill ? 'w-full h-full object-cover' : 'w-[62%] h-[62%] object-contain'}
          />
        </div>
      ) : (
        <div className="flex justify-center items-center w-full h-full font-poppins font-extrabold text-timberWolf text-[17px] tracking-wide">
          {experience.initials}
        </div>
      )
    }>
    <div>
      <h3 className="text-jetLight sm:text-[22px] text-[19px] font-bold font-beckman tracking-[1px] leading-snug">
        {experience.title}
      </h3>
      <p
        className="text-dim text-[15px] font-semibold font-poppins uppercase tracking-[2px] mt-1"
        style={{ margin: 0 }}>
        {experience.company_name}
      </p>
    </div>
    {experience.points.length > 0 && (
    <ul className="mt-4 list-disc ml-5 space-y-2">
      {experience.points.map((point) => (
        <li
          key={point}
          className="text-jetLight text-[14px] font-poppins leading-[22px] tracking-wide"
          style={{ fontWeight: 400 }}>
          {point}
        </li>
      ))}
    </ul>
    )}
  </VerticalTimelineElement>
);

const Timeline = ({ subtitle, title, items }) => (
  <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} sm:pl-16 pl-[2rem]`}>{subtitle}</p>
      <h2 className={`${styles.sectionHeadText} sm:pl-16 pl-[2rem]`}>{title}</h2>
    </motion.div>

    <div className="mt-16 flex flex-col">
      <VerticalTimeline className="vertical-timeline-custom-line">
        {items.map((experience) => (
          <ExperienceCard key={`${experience.company_name}-${experience.title}`} experience={experience} />
        ))}
      </VerticalTimeline>
    </div>
  </>
);

const DevExperienceSection = () => (
  <Timeline
    subtitle="What I've built"
    title="Development Experience."
    items={devExperiences}
  />
);

const AiExperienceSection = () => (
  <Timeline
    subtitle="Training & evaluating AI models"
    title="AI Training Experience."
    items={aiExperiences}
  />
);

const LeadershipExperienceSection = () => (
  <Timeline
    subtitle="Teaching & mentoring"
    title="Leadership Experience."
    items={leadershipExperiences}
  />
);

export const DevExperience = SectionWrapper(DevExperienceSection, 'work');
export const AiExperience = SectionWrapper(AiExperienceSection, 'ai');
export const LeadershipExperience = SectionWrapper(LeadershipExperienceSection, 'leadership');
