
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import {
  Code2,
  Database,
  Globe,
  Server,
  Wrench,
  Brain,
  GraduationCap,
  ArrowUpRight
} from 'lucide-react';

const skillGroups = [
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: ['Java', 'JavaScript', 'C (Basics)']
  },
  {
    title: 'Frontend Development',
    icon: Globe,
    skills: ['HTML5', 'CSS3', 'React.js']
  },
  {
    title: 'Backend Development',
    icon: Server,
    skills: ['Node.js', 'Spring Boot (Basics)', 'REST API Integration']
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['MySQL', 'Firebase']
  },
  {
    title: 'Tools & Technologies',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code']
  },
  {
    title: 'Core Computer Science',
    icon: Brain,
    skills: ['OOP', 'DBMS', 'DSA']
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.1
  });

  const shouldReduceMotion = useReducedMotion();

  const animationProps = shouldReduceMotion
    ? {}
    : {
        variants: containerVariants,
        initial: 'hidden',
        animate: isInView ? 'visible' : 'hidden'
      };

  return (
    <section
      id="about"
      className="portfolio-section bg-background-secondary"
      aria-labelledby="about-heading"
    >
      <div className="portfolio-container">
        <motion.div ref={ref} {...animationProps}>

          {/* Section Heading */}
          <motion.div variants={itemVariants}>
            <h2 id="about-heading" className="section-title">
              About Me
            </h2>

            <p className="text-foreground-muted text-center max-w-2xl mx-auto mb-12">
              A little about my journey, experience and the technologies
              I enjoy working with.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

            {/* About Content */}
            <motion.div
              variants={itemVariants}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <GraduationCap size={24} />
                </div>

                <h3 className="text-2xl font-bold text-foreground">
                  My Journey
                </h3>
              </div>

              <div className="text-base md:text-lg text-foreground-muted leading-relaxed space-y-5">

                <p>
                  I’m a final-year Computer Science Engineering student
                  and an aspiring Full Stack Developer with a passion
                  for building practical, user-focused web applications.
                </p>

                <p>
                  I have hands-on experience with React.js, JavaScript,
                  Java, and SQL, along with exposure to backend development
                  and database integration. Through internships and
                  academic projects, I’ve gained experience in developing
                  web applications, integrating APIs, and working with
                  databases.
                </p>

                <p>
                  I enjoy solving problems, exploring new technologies,
                  and continuously improving my development skills.
                  I’m always eager to learn, collaborate, and turn ideas
                  into meaningful solutions.
                </p>

              </div>

              {/* Quick Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">

                <div className="p-4 rounded-xl bg-card border border-border">
                  <p className="text-sm text-foreground-muted mb-1">
                    Education
                  </p>
                  <p className="font-semibold text-foreground">
                    B.Tech - CSE
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-card border border-border">
                  <p className="text-sm text-foreground-muted mb-1">
                    Current Focus
                  </p>
                  <p className="font-semibold text-foreground">
                    Full Stack Development
                  </p>
                </div>

              </div>
            </motion.div>

            {/* Skills Section */}
            <motion.div
              variants={itemVariants}
              className="space-y-6"
            >

              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <Code2 size={24} />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    Skills & Expertise
                  </h3>
                  <p className="text-sm text-foreground-muted mt-1">
                    Technologies and concepts I work with
                  </p>
                </div>
              </div>

              {/* Skill Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {skillGroups.map((group) => {
                  const Icon = group.icon;

                  return (
                    <motion.div
                      key={group.title}
                      variants={itemVariants}
                      whileHover={
                        shouldReduceMotion
                          ? {}
                          : { y: -4 }
                      }
                      className="p-5 rounded-2xl bg-card border border-border
                        hover:border-primary/50 transition-colors duration-300
                        shadow-sm"
                    >

                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                          <Icon size={20} />
                        </div>

                        <h4 className="font-semibold text-foreground text-sm md:text-base">
                          {group.title}
                        </h4>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1.5 rounded-lg text-xs md:text-sm
                              bg-background-secondary text-foreground-muted
                              border border-border"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </motion.div>
                  );
                })}

              </div>

            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
