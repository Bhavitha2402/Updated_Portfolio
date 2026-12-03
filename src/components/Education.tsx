
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import {
  GraduationCap,
  CalendarDays,
  Award,
  BookOpen
} from 'lucide-react';

const educationData = [
  {
    degree: 'Bachelor of Technology',
    institution: 'Malla Reddy College of Engineering',
    period: '2023 – 2027',
    description: 'Computer Science and Engineering',
    score: '9.09 CGPA',
    scoreLabel: 'Current CGPA',
    status: 'Pursuing',
    icon: GraduationCap
  },
  {
    degree: 'Intermediate',
    institution: 'Sri Chaitanya Junior College',
    period: '2021 – 2023',
    description: 'Mathematics, Physics and Chemistry',
    score: '97.3%',
    scoreLabel: 'Academic Score',
    status: 'Completed',
    icon: Award
  },
  {
    degree: 'Secondary School',
    institution: 'IICT ZM High School',
    period: '2011 – 2021',
    description: 'Secondary School Education',
    score: null,
    scoreLabel: null,
    status: 'Completed',
    icon: BookOpen
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};

const Education = () => {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.1
  });

  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="portfolio-section"
      aria-labelledby="education-heading"
    >
      <div className="portfolio-container">

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >

          {/* Section Heading */}
          <motion.div variants={itemVariants}>
            <h2
              id="education-heading"
              className="section-title"
            >
              Education
            </h2>

            <p className="text-center text-foreground-muted max-w-2xl mx-auto mb-14">
              My academic journey and educational milestones.
            </p>
          </motion.div>

          {/* Education Timeline */}
          <div className="relative max-w-4xl mx-auto">

            {/* Timeline Line */}
            <div
              className="absolute left-3 md:left-1/2
                top-4 bottom-4 w-0.5
                bg-gradient-to-b from-primary via-secondary to-accent
                md:-translate-x-1/2"
              aria-hidden="true"
            />

            <div className="space-y-8 md:space-y-12">

              {educationData.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.degree}
                    variants={itemVariants}
                    className={`relative flex ${
                      index % 2 === 0
                        ? 'md:justify-start'
                        : 'md:justify-end'
                    }`}
                  >

                    {/* Timeline Dot */}
                    <div
                      className="absolute left-3 md:left-1/2
                        top-8 -translate-x-1/2
                        w-4 h-4 rounded-full
                        bg-primary border-4 border-background
                        z-10"
                      aria-hidden="true"
                    />

                    {/* Education Card */}
                    <div
                      className={`w-full pl-10 md:pl-0 md:w-[46%] ${
                        index % 2 === 0
                          ? 'md:pr-8'
                          : 'md:pl-8'
                      }`}
                    >
                      <motion.div
                        whileHover={
                          shouldReduceMotion
                            ? {}
                            : { y: -5 }
                        }
                        className="portfolio-card h-full
                          border border-border
                          hover:border-primary/50
                          transition-colors duration-300"
                      >

                        <div className="flex flex-col gap-5">

                          {/* Card Header */}
                          <div className="flex items-start justify-between gap-3">

                            <div className="p-3 rounded-xl
                              bg-primary/10 text-primary">
                              <Icon size={25} />
                            </div>

                            <span className={`px-3 py-1 rounded-full
                              text-xs font-medium ${
                                item.status === 'Pursuing'
                                  ? 'bg-primary/15 text-primary'
                                  : 'bg-muted text-foreground-muted'
                              }`}>
                              {item.status}
                            </span>

                          </div>

                          {/* Education Details */}
                          <div className="space-y-2">

                            <div className="flex items-center gap-2
                              text-sm text-foreground-muted">
                              <CalendarDays size={15} />
                              <span>{item.period}</span>
                            </div>

                            <h3 className="text-xl font-bold
                              text-foreground">
                              {item.degree}
                            </h3>

                            <p className="text-primary font-semibold">
                              {item.institution}
                            </p>

                            <p className="text-sm md:text-base
                              text-foreground-muted leading-relaxed">
                              {item.description}
                            </p>

                          </div>

                          {/* Academic Score */}
                          {item.score && (
                            <div className="flex items-center gap-3
                              p-3 rounded-xl
                              bg-primary/5 border border-primary/15">

                              <Award
                                size={22}
                                className="text-primary shrink-0"
                              />

                              <div>
                                <p className="text-xs
                                  text-foreground-muted">
                                  {item.scoreLabel}
                                </p>

                                <p className="text-lg font-bold
                                  text-primary">
                                  {item.score}
                                </p>
                              </div>

                            </div>
                          )}

                        </div>

                      </motion.div>
                    </div>

                  </motion.div>
                );
              })}

            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Education;
