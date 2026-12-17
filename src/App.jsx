import {
  Achievements,
  AiExperience,
  LeadershipExperience,
  Contact,
  DevExperience,
  Education,
  Hero,
  Navbar,
  Projects,
  Tech,
} from './components';
import { personal } from './constants';

const App = () => (
  <div className="relative z-0 overflow-x-hidden">
    <Navbar />
    <Hero />

    <div className="bg-tech bg-cover bg-center bg-no-repeat pb-10">
      <Tech />
    </div>

    <div className="bg-flashWhite">
      <div className="bg-experienceLight rounded-tl-[150px] rounded-br-[130px] pt-10">
        <DevExperience />
      </div>
    </div>

    <div className="bg-flashWhite">
      <AiExperience />
    </div>

    <div className="bg-flashWhite">
      <LeadershipExperience />
    </div>

    <div className="bg-flashWhite">
      <Education />
    </div>

    <div className="bg-night pt-16">
      <Projects />
    </div>

    <div className="bg-flashWhite">
      <Achievements />
    </div>

    <div className="relative z-0 bg-night pt-24">
      <Contact />
      <footer className="text-center text-taupe font-poppins text-[13px] pb-8 px-6">
        © {new Date().getFullYear()} {personal.fullName}.
      </footer>
    </div>
  </div>
);

export default App;
