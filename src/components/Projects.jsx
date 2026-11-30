import { useCallback, useEffect, useRef, useState } from 'react'
import { lockScroll, unlockScroll } from '../motion/scroll'
import { ArrowRight, ChevronIcon, CloseIcon } from './icons/BrandIcons'
import ProjectArt from './ProjectArt'
import './Projects.css'

// Cover images live in public/projects/. BASE_URL keeps them working under a subpath.
const cover = (slug) => `${import.meta.env.BASE_URL}projects/${slug}.webp`

/**
 * `cover`: point at a real screenshot (e.g. '/projects/floorplan-ai.jpg' in
 * public/) and it replaces the generated art. `href`: link out to the repo or
 * write-up — leave null and the card shows only the details dialog.
 */
const PROJECTS = [
  {
    title: 'FloorPlan AI — Intelligent Interior Design System',
    category: 'AI / Machine Learning / Computer Vision / Web Application',
    blurb:
      'An AI-based interior design system that analyzes 2D floor plans, detects architectural elements, generates furniture layouts, and provides 3D visualization of selected room designs.',
    detail: [
      'FloorPlan AI is a final-year project that turns an uploaded 2D floor plan into an interactive interior design experience.',
      'A YOLO-based detection service identifies walls, rooms, doors, and windows, while OCR reads room names. The detected room data is stored in Supabase and used to generate several room-specific furniture layouts.',
      'Users can compare scored layouts, select a preferred arrangement, and explore the result in a three.js 3D room with furniture selection, PNG export, GLB export, and design saving.',
    ],
    features: [
      'Floor-plan upload and wall, room, door, and window detection',
      'Room-name OCR and room selection',
      'Rule-based layouts for living rooms, bedrooms, kitchens, bathrooms, and dining areas',
      'Deterministic layout scoring and collision validation',
      'Door and window clearance checking',
      'Interactive three.js 3D visualization',
      'PNG and GLB export',
      'Supabase authentication, profiles, storage, and saved designs',
      'Light and dark themes',
      'Email and account notifications',
    ],
    tech: [
      'Python',
      'FastAPI',
      'YOLO',
      'EasyOCR',
      'React',
      'TypeScript',
      'three.js',
      'Supabase',
      'Docker',
    ],
    contribution: [
      'Designed the overall system architecture',
      'Prepared and analysed the floor-plan dataset',
      'Developed floor-plan element detection and room-name OCR',
      'Built room-specific furniture layout engines',
      'Implemented layout validation and scoring',
      'Integrated detection, backend services, Supabase, and the 3D viewer',
      'Deployed the web application and backend services',
    ],
    tags: ['AI', 'Computer Vision', 'Python', 'YOLO', 'React', 'three.js'],
    art: 'rooms',
    tone: 'violet',
    featured: true,
    cover: cover('floorplan-ai'),
    href: 'https://github.com/kavindamalwewa/Interior-Design-Web',
  },
  {
    title: 'Furniture Layout Generation Module',
    category: 'Python / Algorithm / Interior Design',
    blurb:
      'A dependency-free Python engine that generates, validates, and scores multiple rule-based furniture arrangements for rectangular rooms.',
    detail: [
      'This rule-based furniture layout generation engine creates practical furniture arrangements from structured room information.',
      'The system receives room dimensions, doors, windows, and furniture requirements as input. It generates multiple deterministic layout alternatives and evaluates them using different layout criteria.',
      'Furniture placement is separated from the room-detection stage, allowing the engine to receive room information from an external detection system such as FloorPlan AI.',
    ],
    features: [
      'Room data model',
      'Door and window representation',
      'Furniture data model',
      'Automatic furniture placement',
      'Multiple layout generation',
      '0° and 90° furniture rotation',
      'Furniture quantity support',
      'Room-boundary validation',
      'Furniture collision detection',
      'Door/window clearance checking',
      'Layout scoring',
      'Recommended layout selection',
      'Manual layout selection',
      'JSON input/output',
      'CLI support',
      'Web-based visualization',
    ],
    extra: {
      title: 'Layout scoring',
      body: 'Generated layouts are evaluated using factors such as:',
      items: [
        'Accessibility',
        'Space utilization',
        'Wall alignment',
        'Furniture distribution',
        'Layout completeness',
        'Collision avoidance',
      ],
    },
    tech: ['Python', 'JSON', 'Algorithm Design', 'Rule-Based Systems', 'HTML/CSS/JavaScript'],
    contribution: [
      'Designed the furniture placement logic',
      'Developed deterministic layout generation',
      'Implemented furniture collision and boundary rules',
      'Implemented layout scoring',
      'Developed JSON integration',
      'Tested multiple room configurations',
    ],
    tags: ['Python', 'Algorithms', 'Automation', 'JSON'],
    art: 'layout',
    tone: 'amber',
    cover: cover('sparkshift'),
    href: 'https://github.com/kavindamalwewa/furniture_layout_generate_module',
  },
  {
    title: 'Plant Growth Monitoring & Image Processing System',
    category: 'Computer Vision / Image Processing',
    blurb:
      'A computer vision system that analyzes plant images to measure plant growth and estimate plant health using image-processing techniques.',
    detail: [
      'This project uses digital image processing techniques to analyze plant images captured under controlled conditions.',
      'Images were captured using an iPhone 13 mounted on a tripod, with a ruler included as a reference for real-world measurements. Image-processing techniques were then applied to separate the plant from the background and analyze different regions of the plant.',
      'The system uses color information to identify green and yellow regions and calculate a plant-health-related score based on the detected areas.',
    ],
    features: [
      'Plant image acquisition',
      'Image preprocessing',
      'Background removal',
      'HSV color-space processing',
      'Green-region detection',
      'Yellow-region detection',
      'Morphological operations',
      'Plant size/growth measurement',
      'Reference-based measurement',
      'Plant health estimation',
    ],
    extra: {
      title: 'Image processing techniques',
      items: [
        'HSV segmentation',
        'Morphological opening',
        'Background removal',
        'Green normalization',
        'Dilation',
        'Image subtraction',
      ],
    },
    tech: ['Python', 'OpenCV', 'NumPy', 'Image Processing'],
    contribution: [
      'Image acquisition setup',
      'Image preprocessing',
      'HSV-based segmentation',
      'Background removal',
      'Plant region analysis',
      'Growth measurement',
      'Health-score calculation',
    ],
    tags: ['Python', 'OpenCV', 'Computer Vision', 'Image Processing'],
    art: 'growth',
    tone: 'green',
    cover: cover('plant-growth'),
    href: null,
  },
  {
    title: 'FitNote — Fitness Activity Tracking Application',
    category: 'Android Application / Mobile Development',
    blurb:
      'An Android application for tracking fitness activities, calculating BMI, recording workouts, and visualizing weekly activity data.',
    detail: [
      'FitNote is an Android-based fitness activity tracking application developed as part of the Mobile Application Development module.',
      'The application allows users to create an account, log in, record different physical activities, calculate BMI, and view their activity history. Workout records are stored locally using SQLite, allowing the application to work without requiring a constant internet connection.',
    ],
    features: [
      'User registration',
      'User login',
      'BMI calculation',
      'Fitness activity recording',
      'Activity history',
      'Weekly activity tracking',
      'Activity categorization',
      'Color-coded activity records',
      'Weekly activity charts',
      'Local database storage',
      'CRUD operations',
      'Offline functionality',
      'Material Design interface',
    ],
    extra: {
      title: 'Supported activities',
      items: [
        'Walking',
        'Running',
        'Cycling',
        'Push-ups',
        'Squats',
        'Weightlifting',
        'Jumping jacks',
        'Bicycle crunches',
        'Bicep curls',
        'Shoulder press',
      ],
    },
    tech: ['Java', 'Android Studio', 'SQLite', 'XML', 'Material Design 3', 'MPAndroidChart', 'Gradle'],
    contribution: [
      'Android UI development',
      'SQLite database implementation',
      'Activity tracking functionality',
      'BMI calculation',
      'Data visualization',
    ],
    tags: ['Android', 'Java', 'SQLite', 'Mobile Development'],
    art: 'mobile',
    tone: 'cyan',
    cover: cover('fitnote'),
    href: 'https://github.com/kavindamalwewa/FitNote_Fitness_Activity_Tracking_Application',
  },
  {
    title: 'Vehicle Image Classification Model',
    category: 'Deep Learning / CNN / Computer Vision',
    blurb:
      'A CNN-based deep learning model that classifies vehicle images into bus, car, motorcycle, and truck categories.',
    detail: [
      'This project trains and compares convolutional neural network approaches for classifying vehicle images into four categories: bus, car, motorcycle, and truck.',
      'It includes a custom CNN trained from scratch and a MobileNetV2 transfer-learning implementation. The training pipeline includes augmentation, evaluation metrics, confusion-matrix visualization, and Tkinter-based prediction tools.',
    ],
    features: [
      'Image dataset preparation',
      'Image preprocessing',
      'Custom CNN implementation',
      'MobileNetV2 transfer learning',
      'Data augmentation',
      'Accuracy and loss visualization',
      'Confusion-matrix and classification-report generation',
      'Tkinter GUI-based prediction',
      'Confidence-bar chart for predictions',
      'Top-three prediction display',
    ],
    tech: [
      'Python',
      'TensorFlow',
      'Keras',
      'NumPy',
      'Matplotlib',
      'scikit-learn',
      'Seaborn',
      'Tkinter',
    ],
    contribution: [
      'Prepared and organised vehicle image classes',
      'Built the custom CNN architecture',
      'Implemented MobileNetV2 transfer learning',
      'Applied training and data-augmentation pipelines',
      'Evaluated models with metrics and confusion matrices',
      'Developed GUI tools for image prediction',
      'Exported trained models and training history',
    ],
    tags: ['Python', 'CNN', 'TensorFlow', 'Keras', 'Deep Learning'],
    art: 'classify',
    tone: 'rose',
    cover: cover('image-classifier'),
    href: 'https://github.com/kavindamalwewa/Image_classification_model',
  },
  {
    title: 'Personal Organizer App',
    category: 'C++ / Desktop Application',
    blurb: 'A C++ application designed to help users manage personal tasks and information in an organized way.',
    detail: [
      'The Personal Organizer App was developed as a C++ application for managing personal information and tasks.',
      'The project focuses on implementing programming fundamentals, data management, user interaction, and structured application logic.',
    ],
    features: [
      'Task management',
      'Personal information management',
      'Add and manage records',
      'Update existing information',
      'Delete records',
      'Search/manage stored information',
    ],
    tech: ['C++', 'Object-Oriented Programming'],
    contribution: [
      'Application logic',
      'Data management',
      'User interaction',
      'Object-oriented programming implementation',
    ],
    tags: ['C++', 'OOP', 'Desktop Application'],
    art: 'organizer',
    tone: 'indigo',
    cover: cover('personal-organizer'),
    href: 'https://github.com/kavindamalwewa/personalOrganizer-App',
  },
  {
    title: '2D Browser Game',
    category: 'Web Development / Game Development',
    blurb:
      'A browser-based 2D game developed using HTML, CSS, and JavaScript with interactive gameplay and user controls.',
    detail: [
      'This project is a lightweight 2D browser game developed to demonstrate JavaScript programming, interactive user interfaces, game logic, and event handling.',
      'The game runs directly in a web browser without requiring additional software installation.',
    ],
    features: [
      '2D gameplay',
      'Keyboard/user interaction',
      'Game logic',
      'Player controls',
      'Score/game-state handling',
      'Browser-based execution',
      'Interactive UI',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    contribution: [
      'Game logic development',
      'User controls',
      'Frontend development',
      'Game interface',
      'JavaScript event handling',
    ],
    tags: ['JavaScript', 'HTML', 'CSS', 'Game Development'],
    art: 'game',
    tone: 'teal',
    cover: cover('browser-game'),
    href: 'https://github.com/kavindamalwewa/2D-game',
  },
]

const VISIBLE = 6

function ProjectCard({ project, index, extra, onOpen }) {
  const [coverFailed, setCoverFailed] = useState(false)
  const showCover = project.cover && !coverFailed
  const modifiers = extra ? ' project--extra' : ''

  return (
    <article className={`project card tone-${project.tone}${modifiers}`} style={{ '--i': index }}>
      <div className="project__media">
        {showCover ? (
          <img
            className="project__cover"
            src={project.cover}
            alt=""
            width="1600"
            height="1000"
            loading="lazy"
            decoding="async"
            onError={() => setCoverFailed(true)}
          />
        ) : (
          <ProjectArt variant={project.art} />
        )}
      </div>

      <div className="project__body">
        <p className="project__category">{project.category}</p>
        <h3 className="project__title">{project.title}</h3>
        <p className="project__blurb">{project.blurb}</p>

        <ul className="project__tags">
          {project.tags.map((tag) => (
            <li className="tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>

        <div className="project__actions">
          <button className="project__link" type="button" onClick={() => onOpen(project)}>
            View details
            <ArrowRight className="project__arrow" aria-hidden="true" />
            <span className="sr-only"> — {project.title}</span>
          </button>
          {project.href && (
            <a
              className="project__repo"
              href={project.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              Repository
              <span className="sr-only"> for {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function DetailList({ title, items }) {
  if (!items?.length) return null
  return (
    <div className="sheet__block">
      <h4 className="sheet__heading">{title}</h4>
      <ul className="sheet__list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function ProjectSheet({ project, onClose }) {
  const panelRef = useRef(null)

  // Restore focus to whatever opened the sheet, and keep the page behind it still.
  useEffect(() => {
    const opener = document.activeElement
    lockScroll('project-sheet')
    panelRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      unlockScroll('project-sheet')
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [onClose])

  return (
    // data-lenis-prevent: the dialog scrolls natively while the page stays put.
    <div className="sheet" role="presentation" onClick={onClose} data-lenis-prevent>
      <div
        className={`sheet__panel tone-${project.tone}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        tabIndex={-1}
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet__media">
          {project.cover ? (
            <img className="sheet__cover" src={project.cover} alt="" width="1600" height="1000" />
          ) : (
            <ProjectArt variant={project.art} />
          )}
          <button className="sheet__close" type="button" onClick={onClose} aria-label="Close details">
            <CloseIcon aria-hidden="true" />
          </button>
        </div>

        <div className="sheet__body">
          <p className="project__category">{project.category}</p>
          <h3 className="sheet__title" id="sheet-title">
            {project.title}
          </h3>

          {project.detail.map((para) => (
            <p className="sheet__text" key={para.slice(0, 40)}>
              {para}
            </p>
          ))}

          <div className="sheet__grid">
            <DetailList title="Main features" items={project.features} />
            <DetailList title="My contribution" items={project.contribution} />
          </div>

          {project.extra && (
            <div className="sheet__block">
              <h4 className="sheet__heading">{project.extra.title}</h4>
              {project.extra.body && <p className="sheet__text">{project.extra.body}</p>}
              <ul className="sheet__list sheet__list--wide">
                {project.extra.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="sheet__block">
            <h4 className="sheet__heading">Technologies</h4>
            <ul className="project__tags">
              {project.tech.map((tag) => (
                <li className="tag" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {project.href && (
            <a className="btn btn--primary btn--sm" href={project.href} target="_blank" rel="noreferrer noopener">
              View repository
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState(null)
  const [expanded, setExpanded] = useState(false)
  const close = useCallback(() => setActive(null), [])

  const hidden = PROJECTS.length - VISIBLE
  const shown = expanded ? PROJECTS : PROJECTS.slice(0, VISIBLE)

  return (
    <section className="section projects" id="projects">
      <div className="shell">
        <header className="sectionHead">
          <h2 className="sectionHead__title" data-reveal>
            <span className="sectionHead__accent">Projects</span>
          </h2>
          <span className="sectionHead__rule" aria-hidden="true" data-line />
        </header>

        {/* The first six fade up on scroll; cards revealed by "Show more" animate in via CSS. */}
        <div className="projects__grid" data-stagger>
          {shown.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={expanded && i >= VISIBLE ? i - VISIBLE : i}
              extra={i >= VISIBLE}
              onOpen={setActive}
            />
          ))}
        </div>

        {hidden > 0 && (
          <div className="projects__more">
            <button
              className="btn btn--ghost showMore"
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? 'Show less' : 'Show more'}
              <ChevronIcon
                className={`showMore__chevron ${expanded ? 'is-up' : ''}`}
                aria-hidden="true"
              />
              <span className="sr-only">
                {expanded ? ' — collapse to 6 projects' : ` — ${hidden} more project${hidden > 1 ? 's' : ''}`}
              </span>
            </button>
          </div>
        )}
      </div>

      {active && <ProjectSheet project={active} onClose={close} />}
    </section>
  )
}
