
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import {
  ExternalLink,
  Github,
  BriefcaseBusiness,
  CarFront,
  Building2,
  HeartPulse,
  Sparkles,
} from 'lucide-react';

const projects = [
  {
    id: 'recruitment-platform',
    title: 'AI Recruitment & Placement Platform',
    category: 'Full Stack Development',
    description:
      'A multi-role recruitment and placement platform designed for students, recruiters, administrators and placement teams. Includes a recommendation component using KNN, TF-IDF and cosine similarity to suggest relevant opportunities.',
    technologies: [
      'React.js',
      'Spring Boot',
      'MySQL',
      'Flask',
      'KNN',
      'TF-IDF',
    ],
    icon: BriefcaseBusiness,
    gradient: 'from-primary to-secondary',
    status: 'In Progress',
    statusStyle: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    links: [],
  },
  {
    id: 'traffic-analytics',
    title: 'Multi-Camera Traffic Analytics',
    category: 'Final Year Major Project',
    description:
      'An AI-based traffic analytics project focused on vehicle detection, automatic number plate recognition (ANPR), multi-camera vehicle tracking and trajectory analysis to support smarter urban traffic monitoring.',
    technologies: [
      'Computer Vision',
      'ANPR',
      'Vehicle Tracking',
      'Traffic Analytics',
    ],
    icon: CarFront,
    gradient: 'from-secondary to-accent',
    status: 'In Progress',
    statusStyle: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    links: [],
  },
  {
    id: 'purecity',
    title: 'PureCity',
    category: 'Smart City Platform',
    description:
      'A smart-city grievance reporting platform that helps citizens report civic issues and provides an administrative interface to manage and monitor reported problems.',
    technologies: [
      'React.js',
      'Node.js',
      'JavaScript',
      'Dashboard UI',
    ],
    icon: Building2,
    gradient: 'from-primary to-accent',
    status: 'Live Project',
    statusStyle: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    links: [
      {
        label: 'Live Demo',
        href: 'https://inefficient-public-grievance-data-a.vercel.app/',
      },
    ],
  },
  {
    id: 'glowpathway',
    title: 'GlowPathway',
    category: 'Web Development',
    description:
      'A wellness-focused platform that encourages self-improvement through habit-building guidance, mood tracking, reminders, gamification, social connectivity and health-related educational resources.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Tailwind CSS',
    ],
    icon: HeartPulse,
    gradient: 'from-accent to-secondary',
    status: 'Live Project',
    statusStyle: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    links: [
      {
        label: 'Live Demo',
        href: 'https://bhavitha2402.github.io/website/',
      },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.12,
  });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="portfolio-section bg-background-secondary"
      aria-labelledby="projects-heading"
    >
      <div className="portfolio-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section Heading */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full border border-primary/20 bg-primary/10 text-primary text-sm font-medium">
              <Sparkles size={16} />
              My Work
            </div>

            <h2
              id="projects-heading"
              className="section-title"
            >
              Featured Projects
            </h2>

            <p className="max-w-2xl mx-auto mt-4 text-foreground-muted leading-relaxed">
              A collection of projects where I explore full-stack
              development, problem-solving and practical technology
              applications.
            </p>
          </motion.div>

          {/* Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {projects.map((project) => {
              const ProjectIcon = project.icon;

              return (
                <motion.article
                  key={project.id}
                  variants={itemVariants}
                  whileHover={
                    !shouldReduceMotion
                      ? { y: -6 }
                      : undefined
                  }
                  className="portfolio-card group relative flex flex-col h-full overflow-hidden transition-shadow duration-300 hover:shadow-xl"
                >
                  {/* Gradient Accent */}
                  <div
                    className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.gradient}`}
                  />

                  {/* Project Header */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4 min-w-0">
                      <div
                        className={`shrink-0 p-3 rounded-xl bg-gradient-to-br ${project.gradient} bg-opacity-10`}
                      >
                        <ProjectIcon
                          size={27}
                          className="text-white"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm text-foreground-muted mb-1">
                          {project.category}
                        </p>

                        <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border ${project.statusStyle}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-foreground-muted leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Technology Stack */}
                  <div className="mb-6">
                    <p className="text-sm font-semibold text-foreground mb-3">
                      Technologies & Concepts
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 text-xs sm:text-sm rounded-full bg-muted text-foreground-muted border border-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
                    {project.links.length > 0 ? (
                      project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${link.label} - ${project.title}`}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary/10 text-primary border border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <ExternalLink size={16} />
                          {link.label}
                        </a>
                      ))
                    ) : (
                      <p className="text-sm text-foreground-muted">
                        {project.id === 'traffic-analytics'
                          ? 'Development in progress'
                          : 'Project demo / repository link to be added'}
                      </p>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* GitHub CTA */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-12"
          >
            <p className="text-foreground-muted mb-5">
              Interested in exploring more of my work?
            </p>

            <a
              href="https://github.com/Bhavitha2402"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Github size={19} />
              View GitHub Profile
              <ExternalLink size={16} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
