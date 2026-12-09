import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Github,
  Linkedin,
  Mail,
  Download,
  Sun,
  Moon,
  Menu,
  X,
  Plus,
  Copy,
  Check,
  BookOpen,
  FileText,
  Globe,
  Code2,
  MapPin,
} from 'lucide-react'
import Knot from './Knot.jsx'
import { resume } from './resume.js'
import './styles.css'
const github = 'https://github.com/AdithyaHrudai',
  linkedin = 'https://www.linkedin.com/in/adithyahrudai/',
  email = 'hrudaiadithya8@gmail.com'
const journal =
  'https://www.irjmets.com/paperdetail.php?paperId=1f9714fc552a51c9a6772f6d0663d239'
const outbound = { target: '_blank', rel: 'noopener noreferrer' }
const projects = [
  {
    title: 'PPE Detection',
    category: 'Computer vision',
    repo: 'PPE',
    demo: 'https://detect-ppe-online.streamlit.app/',
    stack: ['YOLO11', 'PyTorch', 'OpenCV', 'Streamlit'],
    summary:
      'Checks protective equipment for each worker in live video and flags missing gear for plant supervisors.',
    lead: 'Which worker is missing protective gear?',
    detail:
      'At RINL Vizag Steel Plant, I worked on a computer vision system that checks safety equipment in images and video. Detecting a helmet somewhere in a frame is only part of the problem. The system also has to work out who is wearing it.',
    method:
      'The model detects people and seven types of equipment. It matches each item to a worker using its position, then checks it against the required gear. ByteTrack follows each person across frames so the report counts individual workers.',
    finding:
      'On the validation set, the detector achieved 92.5% mAP at an intersection-over-union threshold of 0.50 across all eight classes. The dashboard shows missing items and exports a CSV report.',
  },
  {
    title: 'TimetableGenius',
    category: 'Scheduling & optimization',
    repo: 'Time-Table-AU',
    demo: 'https://timetablegenius-bto0.onrender.com/',
    stack: ['React 19', 'FastAPI', 'MongoDB', 'Docker'],
    summary:
      'Schedules four years of computer science classes at Andhra University without double-booking faculty or lab groups.',
    lead: 'How do you fit four years of classes into one timetable?',
    detail:
      'The CSE department needed a weekly schedule that accounted for shared faculty, teaching limits and separate lab groups. Moving one session could create a conflict in a different year.',
    method:
      'I built a scheduler that tries 60 randomized arrangements. Each run assigns classes to available slots while checking constraints, and the application keeps the best result. A React interface connects to a FastAPI service backed by MongoDB.',
    finding:
      'The application generates clash-free timetables across all four academic years and exports them as PDFs in Andhra University’s official format.',
  },
  {
    title: 'NirikshaID Bench',
    category: 'AI evaluation',
    repo: 'NireekshaID',
    stack: ['Qwen2.5-VL', 'Tesseract OCR', 'Random forest'],
    summary:
      'Tests whether models can spot altered documents, even when they read the text correctly.',
    lead: 'Can a model read a document accurately and still miss an edit?',
    detail:
      'I built a benchmark of 600 synthetic documents to study this question without exposing anyone’s personal data. All cards use a fictional design and synthetic identities.',
    method:
      'I compared a vision-language model against an OCR pipeline with a random forest classifier. Thirty matched pairs isolate the effect of an edit, while 40 genuine but unusual cards test how often the system raises false alarms.',
    finding:
      'In two small evaluations of 20 samples each, Qwen matched 98–99% of fields after normalization, yet scored zero on tamper F1. On this benchmark, reading text accurately gave little indication of whether the model could detect a change.',
  },
]
const nav = [
  ['projects', 'Projects'],
  ['research', 'Research'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
]
function Resume({ full = false }) {
  return (
    <a
      className="resume"
      href={full ? resume.download : resume.view}
      {...outbound}
      aria-label={
        full
          ? 'Download résumé PDF from Google Drive'
          : 'View résumé PDF on Google Drive'
      }
    >
      {full ? <Download size={17} /> : <FileText size={17} />}
      {full ? 'Download résumé' : 'Résumé'}
    </a>
  )
}

function Social() {
  return (
    <div className="social">
      <a href={github} {...outbound}>
        <Github />
        GitHub
      </a>
      <a href={linkedin} {...outbound}>
        <Linkedin />
        LinkedIn
      </a>
      <a href={'mailto:' + email}>
        <Mail />
        Email
      </a>
    </div>
  )
}
function Header({ light, toggle }) {
  const [menu, setMenu] = useState(false),
    [current, setCurrent] = useState('')
  useEffect(() => {
    const scroll = () => {
      const id = nav
        .filter(
          ([i]) =>
            document.getElementById(i).getBoundingClientRect().top <=
            innerHeight * 0.32,
        )
        .at(-1)?.[0]
      setCurrent(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 5
          ? 'contact'
          : id || '',
      )
    }
    const key = (e) => {
      if (e.key === 'Escape') setMenu(false)
    }
    scroll()
    addEventListener('scroll', scroll, { passive: true })
    addEventListener('keydown', key)
    return () => {
      removeEventListener('scroll', scroll)
      removeEventListener('keydown', key)
    }
  }, [])
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false)
      }}
    >
      <div className="wrap bar">
        <a
          className="monogram"
          href="#top"
          aria-label="Adithya Hrudai, home"
          onClick={() => setMenu(false)}
        >
          AH<span>.</span>
        </a>
        <nav
          id="nav"
          aria-label="Main navigation"
          className={menu ? 'open' : ''}
        >
          {nav.map(([id, name]) => (
            <a
              href={'#' + id}
              key={id}
              aria-current={current === id ? 'location' : undefined}
              onClick={() => setMenu(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="round theme"
            onClick={toggle}
            aria-label={'Switch to ' + (light ? 'dark' : 'light') + ' theme'}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <Resume />
          <button
            className="round mobile"
            aria-controls="nav"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
            aria-label={menu ? 'Close menu' : 'Open menu'}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
function Artwork({ index }) {
  return (
    <div className={'art art' + index} aria-hidden="true">
      <img alt="" src="/projects.webp" draggable="false" />
    </div>
  )
}
function Details({ index, close }) {
  const modal = useRef(null),
    p = projects[index]
  useEffect(() => {
    const d = modal.current,
      focus = document.activeElement
    d.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      d.close()
      document.body.style.overflow = ''
      focus?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={modal}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      aria-labelledby="detailTitle"
      onClick={(e) => {
        if (e.target === modal.current) close()
      }}
    >
      <article className="detail">
        <button
          onClick={close}
          className="round close"
          aria-label="Close project"
        >
          <X />
        </button>
        <div className="eyebrow">{p.category}</div>
        <h2 id="detailTitle">{p.title}</h2>
        <div className="chips">
          {p.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <h3>{p.lead}</h3>
        <p>{p.detail}</p>
        <h4>Approach</h4>
        <p>{p.method}</p>
        <h4>Results</h4>
        <p>{p.finding}</p>
        <div className="links">
          <a {...outbound} href={github + '/' + p.repo}>
            <Github />
            View source
          </a>
          {p.demo && (
            <a {...outbound} href={p.demo}>
              <Globe />
              Live demo
            </a>
          )}
        </div>
      </article>
    </dialog>
  )
}
function Contact() {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.querySelector('.email'))
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
    }
  }
  return (
    <section id="contact" className="split section">
      <h2>Contact</h2>
      <div>
        <h3>Get in touch</h3>
        <p>
          I’m open to full-time roles, internships, research fellowships, and
          collaborations.
        </p>
        <div className="mailrow">
          <a href={'mailto:' + email} className="email">
            {email}
          </a>
          <button
            className="round"
            onClick={copy}
            aria-label="Copy email address"
            title="Copy email address"
          >
            {copied ? <Check /> : <Copy />}
          </button>
          <span role="status">{copied ? 'Copied' : ''}</span>
        </div>
        <div className="links">
          <a {...outbound} href={github}>
            <Github />
            GitHub
          </a>
          <a {...outbound} href={linkedin}>
            <Linkedin />
            LinkedIn
          </a>
          <Resume full />
        </div>
      </div>
    </section>
  )
}
function App() {
  const [light, setLight] = useState(
    document.documentElement.dataset.theme === 'light',
  )
  const [project, setProject] = useState(null)
  function changeTheme() {
    const value = light ? 'dark' : 'light'
    setLight(!light)
    document.documentElement.dataset.theme = value
    document.querySelector('meta[name="theme-color"]').content = light
      ? '#090d13'
      : '#f9fafc'
    try {
      localStorage.setItem('ah-theme', value)
    } catch {}
  }
  useEffect(() => {
    const obs = new IntersectionObserver(
      (items) =>
        items.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('shown')
            obs.unobserve(entry.target)
          }
        }),
      { rootMargin: '0px 0px 45px 0px' },
    )
    document.querySelectorAll('.section').forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])
  return (
    <div id="top">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header light={light} toggle={changeTheme} />
      <main id="main" className="wrap">
        <section className="hero" aria-labelledby="name">
          <div className="intro">
            <a className="availability" href="#contact">
              <span />
              Open to opportunities
            </a>
            <h1 id="name">Adithya Hrudai</h1>
            <div className="role">
              Software Engineer <em>&amp;</em> AI Researcher
            </div>
            <p>
              I build computer vision systems and study how reliably they work.
              I’m a Computer Science graduate of Andhra University and a former
              intern at RINL Vizag Steel Plant.
            </p>
            <Social />
          </div>
          <Knot light={light} />
        </section>
        <section id="projects" className="section projects">
          <div className="sectionhead">
            <h2>Selected projects</h2>
            <a
              className="all"
              {...outbound}
              href={github + '?tab=repositories'}
            >
              <Github size={17} />
              View all on GitHub
            </a>
          </div>
          <div className="grid">
            {projects.map((p, i) => (
              <article key={p.repo} className="project">
                <Artwork index={i} />
                <div className="projectbody">
                  <div className="eyebrow">{p.category}</div>
                  <h3>
                    <button
                      className="openproject"
                      aria-haspopup="dialog"
                      onClick={() => setProject(i)}
                    >
                      {p.title}
                      <Plus size={20} />
                    </button>
                  </h3>
                  <p>{p.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="research" className="section split">
          <h2>Research</h2>
          <article>
            <div className="eyebrow">IRJMETS &nbsp;·&nbsp; April 2026</div>
            <h3>StockSense AI – A Hybrid Approach for Traders</h3>
            <p className="authors">
              <strong>Devulapalli Adithya Hrudai</strong>, Daliboyina Venkata
              Prem Jayanth Yadav, K.S.S. Soujanya Kumari
            </p>
            <p>
              We combined an LSTM price forecast with technical indicators and
              FinBERT news sentiment. Using ten years of data from 20 Indian
              companies, we studied how closely predictions tracked prices and
              how often they got the direction right.
            </p>
            <p>
              On validation data, the mean absolute percentage error was below
              4%, while directional accuracy ranged from 58% to 63%.
            </p>
            <div className="links">
              <a {...outbound} href="/StockSense-AI.pdf">
                <FileText />
                Read paper
              </a>
              <a {...outbound} href={journal}>
                <BookOpen />
                Journal page
              </a>
              <a {...outbound} href={github + '/LSTM-1'}>
                <Code2 />
                Source code
              </a>
            </div>
          </article>
        </section>
        <section id="experience" className="section split">
          <h2>
            Experience <br className="desktop" />
            <i>&amp;</i> education
          </h2>
          <div>
            <article>
              <div className="eyebrow">May – July 2025</div>
              <h3>RINL Vizag Steel Plant</h3>
              <h4>Project Trainee · Computer Vision</h4>
              <p>
                During my internship in Visakhapatnam, I deployed a real-time
                PPE detection system using YOLO11, CUDA and cuDNN. I built a
                Streamlit dashboard so supervisors could review images and video
                and see which workers were missing protective equipment.
              </p>
            </article>
            <article className="education">
              <div className="eyebrow">November 2022 – April 2026</div>
              <h3>Andhra University</h3>
              <h4>B.Tech (Honours) in Computer Science and Engineering</h4>
              <p>
                College of Engineering, Visakhapatnam &nbsp;·&nbsp; CGPA 8.38/10
              </p>
            </article>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="wrap">
        <span>© 2026 Devulapalli Adithya Hrudai</span>
        <span>
          <MapPin size={15} /> Visakhapatnam, India
        </span>
        <a href="#top">Back to top</a>
      </footer>
      {project !== null && (
        <Details index={project} close={() => setProject(null)} />
      )}
    </div>
  )
}
createRoot(document.getElementById('root')).render(<App />)
