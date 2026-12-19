import { existsSync } from 'node:fs';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Observatory from '@/components/Observatory';
import Soundtrack from '@/components/Soundtrack';
import { Arrow, Monogram, Star } from '@/components/Marks';
import { Projects, Inspirations } from '@/components/Chapters';
import Experience from '@/components/Experience';
import Academics from '@/components/Academics';
import { introduction } from '@/lib/portfolio';

function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <Observatory />
      <div className="frame hero-copy">
        <div className="eyebrow"><Star /> Student &amp; Researcher</div>
        <h1>Rehan<br />Sheak<span>.</span></h1>
        <p>{introduction.hero}</p>
      </div>
      <Soundtrack />
    </section>
  );
}

function About() {
  return (
    <section id="about" className="chapter frame">
      <div className="bio">
        <div>
          <div className="eyebrow"><Star /> 01 &nbsp;/&nbsp; Profile</div>
          <h2>About me<span>.</span></h2>
          {introduction.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <figure className="telescope">
          <Image src="/space/hubble.webp" width={1920} height={1276} alt="Hubble Space Telescope floating above Earth" unoptimized />
          <figcaption className="mono">Hubble &nbsp; / &nbsp; NASA · STS-125</figcaption>
        </figure>
      </div>
      <Academics />
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact">
      <Image src="/space/eagle.webp" alt="" fill unoptimized className="contact-photo" />
      <div className="frame">
        <div className="eyebrow"><Star /> 05 &nbsp;/&nbsp; Contact</div>
        <h2>Get in touch<span>.</span></h2>
        <a className="email" href="mailto:sheak.rehan02@gmail.com">sheak.rehan02@gmail.com <Arrow angle={-45} size={28} /></a>
        <a className="phone" href="tel:+14692686363">469-268-6363</a>
        <div className="signoff">
          <a href="#home" aria-label="Rehan Sheak home"><Monogram /></a>
          <details>
            <summary>Image credits</summary>
            <div className="credits" tabIndex={0}>
              <p>NASA photography: <a href="https://images.nasa.gov/details/iss023e044604">Atlantis</a> (cutout), <a href="https://images.nasa.gov/details/s125e012033">Hubble</a> and <a href="https://images.nasa.gov/details/as11-44-6642">Eagle</a>. The black hole is an AI illustration.</p>
              <p>My Mount Rushmore is a photomontage. The portraits were cropped, toned and blended into the granite of <a href="https://commons.wikimedia.org/wiki/File:Mount_Rushmore_detail_view_(100MP).jpg">Mount Rushmore</a>. Photo: Thomas Wolf, <a href="https://www.foto-tw.de">www.foto-tw.de</a> / Wikimedia Commons. Photo and montage: <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</p>
              <p>Experience features cropped and color-graded NASA photographs. Each image links to its mission record.</p>
              <p>Mars, Saturn, its rings and the Moon use <a href="https://www.solarsystemscope.com/textures/">Solar System Scope textures</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), mapped and relit in Blender.</p>
              <p><a href="https://commons.wikimedia.org/wiki/File:Portrait_of_Sir_Isaac_Newton,_1689_(brightened).jpg">Isaac Newton</a> painted by Godfrey Kneller, 1689. <a href="https://commons.wikimedia.org/wiki/File:Albert_Einstein_Head_cleaned.jpg">Albert Einstein</a> by Oren Jack Turner, 1947. <a href="https://commons.wikimedia.org/wiki/File:Richard_Feynman_1939_MIT_yearbook_portrait.jpg">Richard Feynman</a> from MIT’s 1939 yearbook. <a href="https://commons.wikimedia.org/wiki/File:Oppenheimer_(cropped).jpg">J. Robert Oppenheimer</a> from the U.S. National Archives, 1944.</p>
            </div>
          </details>
          <a href="#home">Back to top <Arrow angle={-90} size={16} /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects video={existsSync('public/media/blindaid-demo.mp4')} />
        <Experience />
        <Inspirations />
      </main>
      <Contact />
    </>
  );
}
