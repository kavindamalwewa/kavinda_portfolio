import {
  BrainIcon,
  CloudIcon,
  CodeGlyph,
  DatabaseIcon,
  GlobeIcon,
  PhoneIcon,
  ShieldIcon,
  ToolsIcon,
} from './icons/BrandIcons'
import './Skills.css'

/**
 * `role` is the track each group belongs to; `note` adds a short qualifier
 * next to a single item.
 */
const GROUPS = [
  {
    title: 'Programming Languages',
    Icon: CodeGlyph,
    tone: 'blue',
    items: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'AI / Machine Learning',
    role: 'Aspiring AI/ML Engineer',
    Icon: BrainIcon,
    tone: 'violet',
    items: [
      'Machine Learning',
      'Computer Vision',
      'OpenCV',
      'YOLO',
      'Deep Learning',
      'CNNs',
      'TensorFlow',
      'Keras',
      'PyTorch',
      'Flask',
    ],
  },
  {
    title: 'Web Development',
    role: 'Software Engineering',
    Icon: GlobeIcon,
    tone: 'cyan',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Node.js',
      'REST APIs',
      'Three.js',
      'Next.js',
      'Tailwind CSS',
      'React Native',
    ],
  },
  {
    title: 'Mobile Development',
    role: 'Software Engineering',
    Icon: PhoneIcon,
    tone: 'amber',
    items: ['Android Studio', 'Java', 'Kotlin'],
  },
  {
    title: 'Backend & Databases',
    role: 'Software Engineering',
    Icon: DatabaseIcon,
    tone: 'green',
    items: [
      'Express',
      'Firebase',
      'MySQL',
      'PostgreSQL',
      'Supabase',
      'SQL Server',
      'MongoDB',
    ],
  },
  {
    title: 'Cloud & Deployment',
    role: 'Software Engineering',
    Icon: CloudIcon,
    tone: 'amber',
    items: ['AWS', 'Microsoft Azure', 'Cloudflare', 'Netlify', 'Railway', 'Render'],
  },
  {
    title: 'QA & Testing',
    role: 'Quality Assurance',
    Icon: ShieldIcon,
    tone: 'fuchsia',
    items: [
      'Software Testing',
      'Manual Testing',
      'Test Case Design',
      'QA Fundamentals',
      { name: 'Postman', note: 'API testing' },
    ],
  },
  {
    title: 'Tools & Workflow',
    role: 'Everyday toolkit',
    Icon: ToolsIcon,
    tone: 'indigo',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Docker',
      'Postman',
      'Jupyter Notebook',
      'Google Colab',
      'Figma',
    ],
  },
]

const asItem = (item) => (typeof item === 'string' ? { name: item } : item)

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="shell">
        <header className="sectionHead">
          <h2 className="sectionHead__title" data-reveal>
            Skills &amp; <span className="sectionHead__accent">Tools</span>
          </h2>
          <span className="sectionHead__rule" aria-hidden="true" data-line />
        </header>

        <div className="skills__grid" data-stagger>
          {GROUPS.map(({ title, role, Icon, tone, items }) => (
            <article className={`skillcard card tone-${tone}`} key={title}>
              <div className="skillcard__head">
                <span className="badge skillcard__badge" aria-hidden="true">
                  <Icon className="skillcard__icon" />
                </span>
                <div>
                  <h3 className="skillcard__title">{title}</h3>
                  <p className="skillcard__role">{role}</p>
                </div>
              </div>

              <ul className="skillcard__list">
                {items.map(asItem).map(({ name, note }) => (
                  <li className="chip" key={name}>
                    {name}
                    {note && <span className="chip__note">{note}</span>}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
