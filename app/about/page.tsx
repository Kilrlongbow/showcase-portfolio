import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FlipPortrait } from "@/components/flip-portrait";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Eugene Chivurayise: a creative developer and designer from Zimbabwe, studying ICT and Media at Fontys in the Netherlands.",
};

// Shown on the back of the portrait
const facts = [
  "Originally from Zimbabwe, currently creating and learning in the Netherlands.",
  "Interested in design, technology, photography, entrepreneurship and the possibilities that exist between them.",
  "Always exploring something new.",
];

const intro = [
  "I'm Eugene Chivurayise, originally from Zimbabwe and currently based in the Netherlands, where I study ICT and Media at Fontys University of Applied Sciences.",
  "I've always been interested in creating things and understanding how they work. Moving to a different country, experiencing new environments and meeting people with different perspectives have all influenced the way I think and approach challenges.",
  "My journey into the creative world has not followed one specific direction. I've explored programming, photography, design, branding and entrepreneurship, with each interest contributing something different to the way I work today.",
  "Studying ICT has given me the technical foundation to understand how things are built, while my creative interests have taught me to look beyond functionality and consider how things are experienced.",
  "Over time, I've become particularly interested in the space where design and technology meet. I enjoy taking an idea that initially exists only as a thought and gradually developing it into something that people can see, use and interact with.",
  "I'm still discovering where my interests will take me, but that is something I genuinely enjoy about working in this field. There is always something new to learn, a different perspective to consider or another way to approach a problem.",
];

const drives = [
  "Curiosity is a big part of how I approach both my work and everyday life. I enjoy understanding why things are the way they are, questioning existing approaches and exploring how something could be done differently.",
  "I'm particularly drawn to work that allows me to combine creative thinking with practical problem-solving. I find satisfaction in the process of developing an idea, experimenting with different possibilities and seeing it gradually become something real.",
  "For me, creating is not just about the final outcome. It's also about what I discover throughout the process and how those experiences influence what I do next.",
];

const disciplines = [
  {
    title: "UX/UI Design",
    text: [
      "I enjoy exploring how people interact with digital products and how design can improve those interactions.",
      "My approach goes beyond deciding how something should look. I'm interested in understanding what people need, how they navigate an experience and how visual and functional decisions can make that experience more intuitive.",
      "Through research, wireframing, prototyping and experimentation, I work towards creating interfaces that balance usability with a strong visual identity.",
    ],
  },
  {
    title: "Front-end Development",
    text: [
      "Development gives me the opportunity to turn creative ideas into something people can actually interact with.",
      "I'm interested in building responsive websites and digital experiences, experimenting with layouts, motion and interactions while understanding the technical decisions that make them possible.",
      "What I particularly enjoy about front-end development is the relationship between design and functionality. Small technical and visual decisions can make a significant difference in how an experience feels.",
    ],
  },
  {
    title: "Creative Technology",
    text: [
      "I'm curious about the possibilities that emerge when technology is used in unconventional and creative ways.",
      "My technical background allows me to explore experiences beyond traditional websites, combining digital interfaces with interactive systems, physical technologies and different forms of experimentation.",
      "I enjoy discovering how emerging technologies can be used to address real challenges or create new ways for people to interact with their surroundings.",
    ],
  },
  {
    title: "Visual Storytelling",
    text: [
      "Photography, branding and visual communication have played an important role in developing my creative perspective.",
      "They have taught me to pay attention to composition, atmosphere, identity and the smaller details that influence how something is perceived.",
      "I enjoy exploring how visuals can communicate ideas, evoke emotions and create a connection without necessarily relying on words.",
    ],
  },
];

const approach = [
  {
    title: "Understand",
    text: [
      "Before deciding what something should look like or how it should function, I try to understand the context behind it.",
      "I ask questions, explore the problem and consider the people who will ultimately experience what is being created.",
    ],
  },
  {
    title: "Explore",
    text: [
      "This is where I allow myself to experiment.",
      "I explore different ideas, visual directions and possible solutions through research, sketches, wireframes and prototypes. I enjoy this stage because it often reveals possibilities that were not immediately obvious.",
    ],
  },
  {
    title: "Create",
    text: [
      "I bring together the different elements of an idea and begin turning them into something tangible.",
      "Whether through design or development, I focus on making decisions that contribute to the overall experience while paying attention to the details that bring everything together.",
    ],
  },
  {
    title: "Reflect & Improve",
    text: [
      "I see feedback and reflection as essential parts of creating.",
      "Not every decision will work as intended, and I value the opportunity to learn from those moments. Through testing, collaboration and iteration, I continue improving both the outcome and my own approach.",
    ],
  },
];

const beyond = [
  "Outside of my academic work, I enjoy photography, exploring business ideas, staying active and working on independent creative ventures.",
  "Photography has particularly influenced how I observe the world around me. It encourages me to notice details, perspectives and moments that might otherwise go unnoticed.",
  "I'm also interested in entrepreneurship and the process of developing ideas into something that can offer real value. I enjoy exploring how creativity, technology and business can complement one another.",
  "These interests give me opportunities to learn outside of a traditional classroom environment and often influence how I approach my academic and professional work.",
  "I believe that having interests outside of a specific profession allows me to bring a broader perspective to the things I create.",
];

const skillGroups = [
  {
    title: "Design",
    skills: ["UX/UI Design", "Interaction Design", "Wireframing", "Prototyping", "Visual Identity", "Responsive Design", "Design Research"],
  },
  {
    title: "Development",
    skills: [
      "HTML & CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Front-end Development",
      "Responsive Web Development",
      "Web Animations",
      "Programming Fundamentals",
    ],
  },
  {
    title: "Creative Technology",
    skills: [
      "Arduino",
      "NFC & RFID Technology",
      "Physical Prototyping",
      "Interactive Systems",
      "Digital Experiences",
      "Technical Experimentation",
    ],
  },
  {
    title: "Creative Media",
    skills: ["Photography", "Visual Storytelling", "Branding", "Creative Direction", "Content Creation", "Visual Communication"],
  },
  {
    title: "Research & Strategy",
    skills: [
      "User Research",
      "Concept Development",
      "Problem Definition",
      "User Testing",
      "Customer Journeys",
      "Creative Problem-Solving",
    ],
  },
  {
    title: "Professional Capabilities",
    skills: [
      "Collaboration",
      "Communication",
      "Presentation",
      "Agile Working",
      "Adaptability",
      "Independent Learning",
      "Critical Thinking",
    ],
  },
];

const future = [
  "I'm currently at a stage in my journey where I want to explore more, challenge myself and gain experience beyond the academic environment.",
  "I'm looking for an internship in UX/UI design, front-end development or creative technology, particularly within an environment where creativity and technical thinking come together.",
  "I want to work alongside people who approach challenges differently, learn from experienced professionals and contribute my own ideas and perspectives.",
  "My goal is not simply to become better at using specific tools or technologies. I want to develop a deeper understanding of how meaningful digital experiences are created and become more confident in bringing ideas from concept to reality.",
];

function Paragraphs({ items, className = "mt-5" }: { items: string[]; className?: string }) {
  return (
    <div className={`${className} space-y-4 text-lg leading-relaxed`}>
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

/** A short personal statement between sections, set as a pull quote */
function Statement({ children }: { children: string }) {
  return (
    <p className="font-heading my-16 border-l-4 border-flag pl-5 text-3xl leading-tight text-balance sm:text-4xl">
      {children}
    </p>
  );
}

const h2Class = "font-heading text-4xl sm:text-5xl";

export default function AboutPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-10 px-4 py-12 sm:px-8 md:grid-cols-[2fr_3fr] md:py-16">
      <FlipPortrait heading="Curious by nature. Creative by choice." facts={facts} className="md:sticky md:top-8" />
      <div className="max-w-[68ch]">
        <p className="text-xs font-semibold tracking-[0.12em] uppercase">About me</p>
        <hr className="my-2 h-0.5 w-12 border-0 bg-flag" />
        <h1 className="font-heading text-6xl text-balance sm:text-7xl">More than what I create.</h1>
        <Paragraphs items={intro} className="mt-6" />

        <section aria-labelledby="drives" className="mt-14">
          <h2 id="drives" className={h2Class}>
            What drives me
          </h2>
          <Paragraphs items={drives} />
        </section>

        <section aria-labelledby="what-i-do" className="mt-14">
          <h2 id="what-i-do" className={h2Class}>
            What I do
          </h2>
          <p className="mt-5 text-lg leading-relaxed">
            I don&apos;t see myself as someone limited to one creative discipline. My interests often overlap, and I
            enjoy bringing different skills together depending on the challenge in front of me.
          </p>
          <div className="mt-8 space-y-8">
            {disciplines.map((discipline) => (
              <div key={discipline.title} className="border-l-4 border-flag pl-5">
                <h3 className="font-heading text-3xl">{discipline.title}</h3>
                <Paragraphs items={discipline.text} className="mt-3" />
              </div>
            ))}
          </div>
        </section>

        <Statement>I&apos;m interested in how things feel, not just how they look.</Statement>

        <section aria-labelledby="approach">
          <h2 id="approach" className={h2Class}>
            From curiosity to creation.
          </h2>
          <Paragraphs
            items={[
              "I believe that creating something meaningful starts with understanding why it needs to exist.",
              "Although every challenge is different, I generally approach my work through a combination of research, exploration, experimentation and reflection. I try to remain open to different perspectives rather than committing to the first idea that comes to mind.",
            ]}
          />
          <ol className="mt-8 space-y-6">
            {approach.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3.5rem_1fr] gap-x-2">
                <span aria-hidden="true" className="font-heading text-3xl text-flag">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-heading text-3xl">{step.title}</h3>
                  <Paragraphs items={step.text} className="mt-2" />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <Statement>Not every idea needs to work, but every idea can teach me something.</Statement>

        <section aria-labelledby="beyond">
          <h2 id="beyond" className={h2Class}>
            There&apos;s more to me than what I build.
          </h2>
          <Paragraphs items={beyond} />
        </section>

        <Statement>My interests don&apos;t exist separately. They influence and strengthen one another.</Statement>

        <section aria-labelledby="skills">
          <h2 id="skills" className={h2Class}>
            Skills and capabilities
          </h2>
          <Paragraphs
            items={[
              "These are the different areas I have explored throughout my education, independent work and creative interests. Some are established parts of my workflow, while others are skills I am actively developing.",
              "I enjoy learning across disciplines and discovering how different capabilities can complement one another.",
            ]}
          />
          <div className="mt-8 space-y-8">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-heading text-2xl">{group.title}</h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="border-l-4 border-flag bg-card px-4 py-3 font-medium">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="heading-next" className="mt-14">
          <h2 id="heading-next" className={h2Class}>
            Always a work in progress.
          </h2>
          <Paragraphs items={future} />
          <Link
            href="/contact"
            className="font-heading mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-space px-5 py-2 text-lg text-papaya transition-colors hover:bg-flag"
          >
            Let&apos;s Talk
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        <Statement>Still learning. Still exploring. Still creating.</Statement>
      </div>
    </div>
  );
}
