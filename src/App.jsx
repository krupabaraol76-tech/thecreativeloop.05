
import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import './App.css'

const EMAIL = 'krupabaraol76@gmail.com'
const INSTAGRAM = 'https://www.instagram.com/thecreatingloop.05/'
const GOOGLE_FORM = ''


const artworks = [
  {
    title: 'The Divine Gaze',
    type: 'Devotional Contemporary Art',
    image: '/public/artworks/artwork-01.jpg',
    description: 'A timeless expression of devotion, brought to life through bold colours and divine details.'
  },
  {
    title: 'The Eternal Mahadev',
    type: 'Devotional Contemporary Art',
    image: '/public/artworks/artwork-02.jpg',
    description: 'A tribute to the infinite power and stillness of the one who is beyond time.'
  },
  {
    title: 'Patience in Every Colour',
    type: 'Decorative Mixed-Media Art',
    image: '/public/artworks/artwork-03.jpg',
    description: 'A little patience, a world of colours, and a beautiful reminder that magic takes time.'
  },
  {
    title: 'An Ode to Bani Thani',
    type: 'Traditional Indian Art',
    image: '/public/artworks/artwork-04.jpg',
    description: 'A celebration of timeless Indian elegance, inspired by the grace of classical Rajasthani art.'
  
  },
  {
    title: 'The Divine Union',
    type: 'Decorative Art',
    image: '/public/artworks/artwork-05.jpg',
    description: 'Not just Love but divine union ,like lotus unfolding its eternity'
  },
  {
    title: 'Krishnaa',
    type: 'Sketch',
    image: '/public/artworks/artwork-06.jpg',
    description: 'In his presence,even silence feels divine'
  },
  {
    title: 'The Batman 1997',
    type: 'Mixed art',
    image: '/public/artworks/artwork-07.jpg',
    description: 'Some stories are not painted, They are Built.'
  },
  {
    title: 'The eyes chico',
    type: 'Devotional Contemporary art',
    image: '/public/artworks/artwork-08.jpg',
    description: 'The sun knew. The moon stayed. The Love became Eternal.'
  },
]


const links = [
  ['Home', '/'],
  ['The Gallery', '/gallery'],
  ['Collections', '/collections'],
  ['The Artist', '/artist'],
  ['Behind the Canvas', '/behind-the-canvas'],
  ['The Shop', '/shop'],
  ['Contact', '/contact'],
]

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <Link to="/" className="logo-link" onClick={() => setOpen(false)}>
        <img src="/public/logo/logo.png" alt="TheCreativeLoop.05 logo"
          onError={e => { e.currentTarget.style.display = 'none' }} />
        <span>TheCreativeLoop<small>.05</small></span>
      </Link>

      <button className="menu-button" onClick={() => setOpen(!open)}>
        {open ? '×' : '☰'}
      </button>

      <nav className={open ? 'navigation open' : 'navigation'}>
        {links.map(([name, path]) => (
          <NavLink key={path} to={path} end={path === '/'}
            onClick={() => setOpen(false)}>
            {name}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}


function Footer() {
  return (
    <footer className="footer">

      <div className="footer-brand">
        <img
          src="/public/logo/logo.png"
          alt="TheCreativeLoop.05 logo"
          onError={e => { e.currentTarget.style.display = 'none' }}
        />

        <span>TheCreativeLoop<small>.05</small></span>

        <p>Where technology finds logic, and art finds expression.</p>
      </div>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/collections">Collections</Link>
        <Link to="/behind">Behind the Canvas</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="footer-socials">
        <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram ↗</a>
        <a href="https://github.com/krupabaraol76-tech" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/krupaba-raol-0b49153a4/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href="mailto:krupabaraol76@gmail.com">Email ↗</a>
      </div>

      <div className="footer-signature">
        <p>Made of creativity, curiosity and a little bit of code.</p>
        <span>Designed with love by TheCreativeLoop.05</span>
        <small>IT STUDENT · DEVELOPER · ARTIST</small>
      </div>

      <small className="copyright">
        © {new Date().getFullYear()} TheCreativeLoop.05 · All rights reserved.
      </small>

    </footer>
  )
}


function PageIntro({ eyebrow, title, description }) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="intro-description">{description}</p>
    </section>
  )
}

function ArtworkCard({ item, index, shop = false }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <motion.article className="art-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.07 }}>
      <div className={`art-image ${imageFailed ? 'empty' : ''}`}>
        {!imageFailed && <img src={item.image} alt={item.title}
          onError={() => setImageFailed(true)} />}
        <div className="art-placeholder">
          <span>THE ARTWORK</span>
          <em>Coming to the gallery</em>
        </div>
      </div>
      <div className="art-details">
        <div>
          <p className="eyebrow">{item.type}</p>
          <h3>{item.title}</h3>
        </div>
        {shop && <Link to="/contact" className="art-enquire">↗</Link>}
      </div>
      <p className="art-description">{item.description}</p>
    </motion.article>
  )
}


function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">ART · EXPRESSION · IMAGINATION</p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Creating a world<br />
            of <em>my own.</em>
          </motion.h1>

          <p className="hero-description">
            Welcome to my creative space — a world of colours,
            imagination, tradition and little details that make
            every creation special.
          </p>

          <div className="hero-actions">
            <Link className="dark-button" to="/gallery">
              Explore my art ↗
            </Link>
            <Link className="under-link" to="/artist">
              Meet the artist
            </Link>
          </div>

          <p className="hero-signature">
            A PERSONAL ART JOURNEY · THECREATIVELOOP.05
          </p>
        </div>

        <motion.div
          className="portrait-area"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="portrait-frame">
            <img
              src="/public/artists/portrait.jpg"
              alt="The artist behind TheCreativeLoop.05"
              onError={e => {
                e.currentTarget.style.display = 'none'
                e.currentTarget.parentElement.classList.add('portrait-empty')
              }}
            />

            <div
              className="portrait-placeholder"
              style={{ display: 'none' }}
            >
              <span>THE ARTIST</span>
              <em>Your portrait goes here</em>
            </div>
          </div>

          <p className="portrait-caption">
            The person behind the creations.
          </p>

          <div className="hero-brand-logo">
            <img
              src="/public/logo/logo.png"
              alt="TheCreativeLoop.05 original brand logo"
              onError={e => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>
        </motion.div>

        <a href="#welcome" className="scroll-cue">
          SCROLL TO DISCOVER ↓
        </a>
      </section>

      <section className="welcome-section" id="welcome">
        <p className="eyebrow">WELCOME TO MY CREATIVE WORLD</p>

        <h2>
          Every creation begins<br />
          with a <em>little imagination.</em>
        </h2>

        <p>
          TheCreativeLoop.05 is a personal space where I share my
          love for art, colour and creative expression. From exploring
          traditional inspirations to experimenting with different
          forms, every piece is part of a journey of learning,
          patience and passion.
        </p>

        <Link to="/artist" className="under-link">
          A little about me ↗
        </Link>
      </section>

      <section className="section featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A GLIMPSE INTO MY WORLD</p>
            <h2>Selected <em>creations.</em></h2>
          </div>

          <Link to="/gallery" className="under-link">
            View gallery ↗
          </Link>
        </div>

        <div className="art-grid">
          {artworks.slice(0, 3).map((item, i) => (
            <ArtworkCard
              key={item.title}
              item={item}
              index={i}
            />
          ))}
        </div>
      </section>

      <section className="quote-section">
        <p className="eyebrow">A THOUGHT FROM THE STUDIO</p>

        <h2>
          There is beauty in<br />
          the process of <em>creating.</em>
        </h2>

        <Link to="/behind-the-canvas" className="light-link">
          Behind the canvas ↗
        </Link>
      </section>

      <section className="home-shop section">
        <div>
          <p className="eyebrow">FIND SOMETHING MEANINGFUL</p>

          <h2>
            Art made with<br />
            <em>feeling.</em>
          </h2>

          <p>
            Explore selected creations and enquire about owning
            an original piece.
          </p>

          <Link to="/shop" className="dark-button">
            Explore the shop ↗
          </Link>
        </div>

        <div className="shop-decoration">
          ART<br />
          <em>with</em><br />
          meaning
        </div>
      </section>
    </>
  )
}

function Gallery() {
  return <>
    <PageIntro eyebrow="THE ARTWORK ARCHIVE"
      title={<>A gallery of<br /><em>expressions.</em></>}
      description="Explore original creations, each carrying its own mood, inspiration and story." />
    <section className="page-content">
      <div className="art-grid two-columns">
        {artworks.map((item, i) => <ArtworkCard key={item.title} item={item} index={i} />)}
      </div>
      <p className="small-note">More artworks will be added as the collection grows.</p>
    </section>
  </>
}


function Collections() {
  const collections = [
    {
      number: '01',
      title: 'The Sacred Soul',
      subtitle: 'DEVOTION & DIVINITY',
      description:
        'An expression of faith, devotion and the beauty of spiritual art. Inspired by divine stories and the timeless connection between art and belief.',
      image: '/public/artworks/artwork-01.jpg',
      quote: 'Where devotion finds its expression.'
    },
    {
      number: '02',
      title: 'Patterns of Imagination',
      subtitle: 'COLOURS & CREATIVITY',
      description:
        'A playful exploration of colours, patterns and intricate details. Every element comes together through patience, experimentation and imagination.',
      image: '/public/artworks/artwork-03.jpg',
      quote: 'A little patience. A world of colours.'
    },
    {
      number: '03',
      title: 'Whispers of Heritage',
      subtitle: 'TRADITION & CULTURE',
      description:
        'Inspired by the richness of Indian traditional art, its graceful forms, cultural stories and enduring artistic language.',
      image: '/public/artworks/artwork-04.jpg',
      quote: 'Celebrating the beauty of timeless traditions.'
    }
  ]

  return (
    <>
      <PageIntro
        eyebrow="A WORLD OF ARTISTIC EXPRESSIONS"
        title={<>Beyond the canvas,<br /><em>into my world.</em></>}
        description="Every artwork belongs to a world of its own. Explore the inspirations, traditions and creative expressions that shape my artistic journey."
      />

      <section className="collections-editorial">
        <div className="collections-intro">
          <span className="eyebrow">THE ARTISTIC UNIVERSE</span>
          <h2>Different inspirations.<br /><em>One creative journey.</em></h2>
          <p>
            These collections represent the different worlds I love
            exploring through art. Each has its own identity,
            inspiration and story.
          </p>
        </div>

        {collections.map((item, index) => (
          <article
            className={`collection-feature ${index % 2 !== 0 ? 'reverse' : ''}`}
            key={item.number}
          >
            <div className="collection-visual">
              <img src={item.image} alt={item.title} />
              <span className="collection-number">{item.number}</span>
            </div>

            <div className="collection-content">
              <span className="eyebrow">{item.subtitle}</span>
              <h2>{item.title}</h2>
              <div className="collection-line"></div>
              <p>{item.description}</p>
              <span className="collection-quote">{item.quote}</span>
            </div>
          </article>
        ))}

        <div className="collections-ending">
          <span className="eyebrow">AND THE JOURNEY CONTINUES</span>
          <h2>There is always<br /><em>more to create.</em></h2>
          <p>New ideas, new colours and new worlds waiting to find their way onto the canvas.</p>
        </div>
      </section>
    </>
  )
}


function Artist() {
  return <>
    <PageIntro
      eyebrow="THE PERSON BEHIND THE PAINT"
      title={<>A mind of technology,<br /><em>a heart full of art.</em></>}
      description="Meet the person behind TheCreativeLoop.05 — where logic meets imagination and creativity finds its own expression."
    />

    <section className="story-section">
      <div className="story-photo">
        <img
          src="/public/artists/portrait.jpg"
          alt="The artist behind TheCreativeLoop.05"
          onError={e => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <span>THE ARTIST</span>
      </div>

      <div className="story-copy">
        <p className="eyebrow">A LITTLE ABOUT ME</p>

        <h2>
          A world of logic.<br />
          A soul of <em>creativity.</em>
        </h2>

        <p>
          Hey ppl! Krupaba this side,the person behind TheCreativeLoop.05.
          I'm currently pursuing my B.Tech in Information
          Technology, exploring a world built around code,
          logic, innovation and technology. But beyond the
          screens and lines of code, there's another side
          of me that has always found its home in art.
        </p>

        <p>
          I believe creativity is not something that needs
          to fit into a particular definition. Whether it
          is experimenting with colours, exploring traditional
          art forms or bringing an idea to life on canvas,
          every creation gives me a new way to express myself.
        </p>

        <p>
          TheCreativeLoop.05 is more than an art page to me.
          It is my personal creative space — a place to
          experiment, learn, grow and share a little piece
          of my imagination with the world.
        </p>

        <p>
          Technology may be shaping my education, but art
          will always have a special place in my heart.
          I don't see them as two different worlds;
          I see them as two parts of who I am.
        </p>

        <div className="artist-signature">
          <span>Different worlds. One creative soul.</span>
          <em>TheCreativeLoop.05</em>
        </div>
      </div>
    </section>
  </>
}


function Behind() {
  return (
    <>
      <PageIntro
        eyebrow="A PERSONAL ART JOURNAL"
        title={<>Beyond what the eyes can see,<br /><em>there is a story within.</em></>}
        description="A little about the thoughts, feelings, experiments and inspirations that make me an artist."
      />

      <section className="journal-page">

        <div className="journal-opening">
          <span className="eyebrow">A NOTE FROM THE ARTIST</span>
          <h2>Art has always been<br />my way of <em>expressing.</em></h2>
          <p>
            Not every thought needs words. Sometimes, colours,
            patterns and a blank canvas are enough to express
            something that is difficult to explain.
          </p>
        </div>

        <article className="journal-entry">
          <span className="journal-number">01 / THE CONNECTION</span>
          <h2>Two worlds, one creative soul.</h2>
          <p>
            My world has two sides that may seem very different
            at first. One revolves around technology, logic,
            problem-solving and the structure of code. The other
            finds freedom in colours, creativity and the
            unpredictability of art.
          </p>
          <p>
            As someone pursuing Information Technology, I spend
            time exploring how things work. But when I turn to
            art, I get to explore how things can feel. I love
            that both worlds allow me to think differently,
            experiment and create something of my own.
          </p>
        </article>

        <article className="journal-entry journal-offset">
          <span className="journal-number">02 / MY INSPIRATION</span>
          <h2>Drawn towards timeless beauty.</h2>
          <p>
            I have a special appreciation for Indian traditional
            art and devotional expressions. There is something
            fascinating about the details, the colours and the
            stories that traditional art carries.
          </p>
          <p>
            Whether it is exploring a devotional composition
            or experimenting with decorative patterns, I enjoy
            discovering different ways to translate inspiration
            into my own artistic expression.
          </p>
        </article>

        <article className="journal-entry">
          <span className="journal-number">03 / THE PROCESS</span>
          <h2>Learning to enjoy every detail.</h2>
          <p>
            Art has taught me to appreciate the little things.
            The choice of a colour, the patience behind a pattern
            and the small details that slowly bring an idea
            together all matter.
          </p>
          <p>
            Not every experiment needs to be perfect. Sometimes
            the most interesting part is simply trying something
            new, learning along the way and allowing creativity
            to take its own direction.
          </p>
        </article>

        <article className="journal-entry journal-offset">
          <span className="journal-number">04 / WHAT ART MEANS TO ME</span>
          <h2>More than what meets the eye.</h2>
          <p>
            For me, TheCreativeLoop.05 is not just a place to
            display finished work. It is a space where I can
            express, explore and grow without limiting myself
            to one style or one definition of creativity.
          </p>
          <p>
            Every new idea gives me something to learn, every
            experiment opens another possibility, and every
            creation becomes a little part of my journey.
          </p>
        </article>

        <div className="journal-ending">
          <span className="eyebrow">A LITTLE REMINDER</span>
          <h2>There is no final destination<br />in <em>creativity.</em></h2>
          <p>
            Just ideas waiting to be explored, stories waiting
            to be expressed and a creative journey that keeps
            unfolding.
          </p>
          <span className="journal-signature">
            With creativity, TheCreativeLoop.05
          </span>
        </div>

      </section>
    </>
  )
}

function Shop() {
  return <>
    <PageIntro eyebrow="THE CREATIVE LOOP SHOP"
      title={<>Art to make a space<br /><em>feel like yours.</em></>}
      description="Browse selected creations and enquire about availability and purchasing." />
    <section className="page-content">
      <div className="shop-notice">
        <span>♡</span>
        <p>Interested in a piece? Contact me with its title to enquire about availability and details.</p>
      </div>
      <div className="art-grid two-columns">
        {artworks.map((item, i) => <ArtworkCard key={item.title} item={item} index={i} shop />)}
      </div>
    </section>
  </>
}


function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="LET'S CONNECT"
        title={<>Every connection begins<br /><em>with a hello.</em></>}
        description="Have an artwork in mind, a custom creation to discuss or simply wish to connect? I'd love to hear from you."
      />

      <section className="contact-page">

        <div className="contact-intro">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Let's create<br /><em>something meaningful.</em></h2>
          <p>
            Whether you're interested in an existing artwork,
            have an idea for a custom creation or simply want
            to say hello, feel free to reach out.
          </p>

          <div className="contact-details">
            <div>
              <span className="eyebrow">EMAIL</span>
              <a href="mailto:krupabaraol76@gmail.com">
                krupabaraol76@gmail.com
              </a>
            </div>

            <div>
              <span className="eyebrow">INSTAGRAM</span>
              <a
                href="https://www.instagram.com/thecreatingloop.05/"
                target="_blank"
                rel="noreferrer"
              >
                @thecreatingloop.05
              </a>
            </div>
          </div>
        </div>

        <div className="contact-form-section">
          <span className="eyebrow">ARTWORK & CUSTOM ORDER ENQUIRY</span>
          <h2>Tell me what's on your mind.</h2>
          <p>
            Fill in the enquiry form below and I'll get back
            to you personally.
          </p>

          <a
            className="contact-form-link"
            href="https://docs.google.com/forms/d/e/1FAIpQLSe41oFSIMcII-g948B3XMuaZ9jTQnw-9c61lnOdQWbcLe2LFw/viewform?usp=publish-editor"
            target="_blank"
            rel="noreferrer"
          >
            OPEN ENQUIRY FORM ↗
          </a>
        </div>

      </section>
    </>
  )
}

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function App() {
  const location = useLocation()
  return <>
    <Header />
    <ScrollTop />
    <AnimatePresence mode="wait">
      <motion.main key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/artist" element={<Artist />} />
          <Route path="/behind-the-canvas" element={<Behind />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<PageIntro eyebrow="NOT FOUND" title={<>Page not<br /><em>found.</em></>} description="Return home to explore the collection." />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
    <Footer />
  </>
}

export default App
