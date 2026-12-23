import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryNotchCases from "@/components/sections/gallery/GalleryNotchCases";
import ProcessStickyNotchSteps from "@/components/sections/features/ProcessStickyNotchSteps";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import TestimonialNotchVideo from "@/components/sections/testimonial/TestimonialNotchVideo";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <LoaderNotchSplit
        brand="Vision Marketing + Advertising"
      />

      <div id="home" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="home" data-scene>
        <ScreenWellHero
          label="Vision Marketing"
          title="Strategic Marketing. Powerful Digital Presence. Measurable Growth."
          description="At Vision Marketing + Advertising, we help businesses grow through strategic digital marketing, creative solutions, and data-driven advertising."
          primaryButton={{
            text: "Schedule a Consultation",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Our Services",
            href: "#platform"
          }}
          screens={[
            "https://img.b2bpic.net/free-photo/homepage-seen-laptop-screen_23-2149416719.jpg",
            "https://img.b2bpic.net/free-photo/digital-devices-displaying-company-data_482257-119238.jpg",
            "https://img.b2bpic.net/free-photo/strategy-performance-target-report-analytics-concept_53876-163287.jpg",
            "https://img.b2bpic.net/free-photo/vacant-table-with-computer-research_482257-119212.jpg",
            "https://img.b2bpic.net/free-photo/group-businesspeople-planning-social-media-application_23-2147847539.jpg",
            "https://img.b2bpic.net/free-photo/top-view-businessman-writing-online-profit-stickey-notes-working-management-strategy_482257-15640.jpg",
            "https://img.b2bpic.net/free-photo/programming-background-collage_23-2149901766.jpg",
            "https://img.b2bpic.net/free-photo/arrangement-with-desk-notes-wall_23-2148128327.jpg",
            "https://img.b2bpic.net/free-photo/wooden-desk-with-mouse-envelopes_1134-198.jpg",
            "https://img.b2bpic.net/free-photo/empty-startup-office-displays-statistics_482257-119484.jpg",
            "https://img.b2bpic.net/free-photo/financial-application-ui-pc-screen-showing-company-revenue_482257-119232.jpg",
            "https://img.b2bpic.net/free-photo/business-concept-with-copy-space-office-desk-table-with-pen-focus-analysis-chart-computer-notebook-cup-coffee-desk-vintage-tone-retro-filter-selective-focus_1418-535.jpg"
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Our Expertise"
          title="Comprehensive Marketing Solutions"
          description="We offer a complete suite of digital services designed to scale your business."
          items={[
            {
              label: "PPC Ads",
              title: "Google Ads",
              description: "Full campaign management: keyword research, audience targeting, and budget conversion optimization.",
              imageSrc: "https://img.b2bpic.net/free-photo/digital-devices-displaying-company-data_482257-119238.jpg",
              imageAlt: "Digital devices displaying company data",
              cta: {
                text: "Explore Ads",
                href: "#contact"
              }
            },
            {
              label: "Social Media",
              title: "Social Strategy",
              description: "Comprehensive strategy, content creation, scheduling, and active community engagement.",
              imageSrc: "https://img.b2bpic.net/free-photo/arrangement-with-desk-notes-wall_23-2148128327.jpg",
              imageAlt: "Arrangement with desk and notes on wall",
              cta: {
                text: "Explore Social",
                href: "#contact"
              }
            },
            {
              label: "SEO Growth",
              title: "SEO Services",
              description: "Technical SEO, content strategy, and on-page optimization to rank higher on search engines.",
              imageSrc: "https://img.b2bpic.net/free-photo/strategy-performance-target-report-analytics-concept_53876-163287.jpg",
              imageAlt: "Strategy Performance Target Report Analytics Concept",
              cta: {
                text: "Explore SEO",
                href: "#contact"
              }
            },
            {
              label: "Web Development",
              title: "Website Design",
              description: "Responsive, high-conversion websites optimized for performance, speed, and brand credibility.",
              imageSrc: "https://img.b2bpic.net/free-photo/programming-background-collage_23-2149901766.jpg",
              imageAlt: "Programming background collage",
              cta: {
                text: "Explore Web",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="gallery-notch-cases" data-webild-section="GalleryNotchCases" data-webild-section-id="GalleryNotchCases-1" data-section="gallery-notch-cases">
        <GalleryNotchCases
          label="Client Work"
          title="Proven Campaign Results for Growing Brands"
          items={[
            {
              title: "Enterprise E-Commerce Paid Search Strategy",
              tag: "Google Ads",
              meta: "+340% ROI",
              description: "Scaled revenue through targeted keyword restructuring, negative match optimization, and automated bidding strategies across high-intent search terms.",
              imageSrc: "https://img.b2bpic.net/free-photo/vacant-table-with-computer-research_482257-119212.jpg",
              imageAlt: "Vacant table with computer for research",
              href: "#contact"
            },
            {
              title: "B2B SaaS Lead Generation & Content Campaign",
              tag: "Social Media",
              meta: "2.8x Leads",
              description: "Developed authority-building social campaigns, interactive ad creatives, and high-converting landing pages that drove qualified B2B inquiries.",
              imageSrc: "https://img.b2bpic.net/free-photo/group-businesspeople-planning-social-media-application_23-2147847539.jpg",
              imageAlt: "Group of businesspeople planning on social media application",
              href: "#contact"
            },
            {
              title: "Local Healthcare Organic Search Optimization",
              tag: "SEO Strategy",
              meta: "Top Rank #1",
              description: "Optimized technical site architecture, local schema, and targeted content to achieve front-page dominance in competitive regional markets.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-businessman-writing-online-profit-stickey-notes-working-management-strategy_482257-15640.jpg",
              imageAlt: "Top view of businessman writing online profit on stickey notes working at management strategy",
              href: "#contact"
            },
            {
              title: "Custom Web Redesign & Conversion Optimization",
              tag: "Web Design",
              meta: "+185% Convs",
              description: "Built a high-performance corporate website designed for speed, mobile responsiveness, and seamless user conversion pathways.",
              imageSrc: "https://img.b2bpic.net/free-photo/homepage-seen-laptop-screen_23-2149416719.jpg",
              imageAlt: "Homepage seen on laptop screen",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessStickyNotchSteps" data-webild-section-id="ProcessStickyNotchSteps-1" data-section="process" data-scene>
        <ProcessStickyNotchSteps
          label="Our Process"
          title="Our Proven Process"
          description="A structured, data-driven approach to growing your brand and maximizing marketing performance."
          items={[
            {
              title: "Discover",
              description: "We start by understanding your unique business challenges, goals, and target audience to build the right foundation.",
              imageSrc: "https://img.b2bpic.net/free-photo/business-concept-with-copy-space-office-desk-table-with-pen-focus-analysis-chart-computer-notebook-cup-coffee-desk-vintage-tone-retro-filter-selective-focus_1418-535.jpg",
              imageAlt: "Business concept with copy space. Office desk table with pen focus and analysis chart, computer, notebook, cup of coffee on desk.Vintage tone Retro filter, selective focus."
            },
            {
              title: "Strategize",
              description: "We develop custom data-backed marketing strategies designed to deliver measurable results and growth.",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-startup-office-displays-statistics_482257-119484.jpg",
              imageAlt: "Empty startup office displays statistics"
            },
            {
              title: "Execute",
              description: "Our creative teams deploy your campaigns with precision, monitoring every metric for optimal impact.",
              imageSrc: "https://img.b2bpic.net/free-photo/male-female-graphic-designers-interacting-with-each-other_1170-2975.jpg",
              imageAlt: "Male and female graphic designers interacting with each other"
            },
            {
              title: "Optimize",
              description: "We continually refine and enhance your performance to ensure long-term, scalable success.",
              imageSrc: "https://img.b2bpic.net/free-photo/financial-application-ui-pc-screen-showing-company-revenue_482257-119232.jpg",
              imageAlt: "Financial application UI on PC screen showing company revenue"
            }
          ]}
          stepText="Step"
        />
      </div>

      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about">
        <AboutCentredStatementLogos
          label="Why Choose Us"
          title="We combine strategy, creativity, and analytics to drive consistent digital growth for your business."
          items={[
            {
              name: "Google Partner"
            },
            {
              name: "Meta Premier"
            },
            {
              name: "HubSpot Partner"
            },
            {
              name: "Semrush Agency"
            },
            {
              name: "Clutch Elite"
            }
          ]}
        />
      </div>

      <div id="testimonial-notch-video-1" data-webild-section="TestimonialNotchVideo" data-webild-section-id="TestimonialNotchVideo-1" data-section="testimonial-notch-video-1">
        <TestimonialNotchVideo
          label="Client Success"
          quote="Vision Marketing + Advertising transformed our campaigns, doubling our qualified lead volume and boosting ROI in six months."
          name="Sarah J."
          role="CEO"
          company="Growth Partners"
          avatarSrc="https://img.b2bpic.net/free-photo/smiling-young-woman-typing-her-laptop_231208-13559.jpg"
          imageSrc="https://img.b2bpic.net/free-photo/angry-manager-office-berating-worker-hitting-performance-targets_482257-126645.jpg"
          imageAlt="Angry manager in office berating worker for not hitting performance targets"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Need Help?"
          title="Common Questions"
          description="Everything you need to know about partnering with Vision Marketing + Advertising."
          contactLabel="Still Curious?"
          contactTitle="Schedule a consultation with our strategic marketing experts."
          contactButton={{
            text: "Contact Us",
            href: "#contact"
          }}
          items={[
            {
              title: "What digital marketing services do you provide?",
              description: "We provide a complete suite of services including Google Ads, social media management, SEO, web development, video production, and ongoing analytics."
            },
            {
              title: "How do you measure success?",
              description: "We focus on key performance indicators like ROI, lead quality, conversion rates, and website traffic, providing monthly reports on all metrics."
            },
            {
              title: "Can I get a personalized strategy?",
              description: "Absolutely. Every partner receives a custom strategy aligned specifically with their industry, goals, and budget."
            },
            {
              title: "Do you work on a monthly basis?",
              description: "Yes, we focus on ongoing optimization to ensure continuous improvements in your campaigns."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Get Started"
          title="Schedule Your Strategic Consultation"
          description="Ready to scale your business with strategic digital marketing?"
          itemsTitle="What Happens Next"
          items={[
            "We review your business goals",
            "A strategy consultant reaches out",
            "We present a customized roadmap"
          ]}
          note="No commitment required"
          topics={[
            "Google Ads Management",
            "Social Media Marketing",
            "SEO & Web Development",
            "Video & Email Campaigns"
          ]}
          submitText="Submit Inquiry"
          labels={{
            name: "Full Name",
            role: "Job Title",
            phone: "Phone Number",
            email: "Business Email",
            company: "Company Name",
            topic: "Primary Service Interest"
          }}
          placeholders={{
            name: "Jordan Foster",
            role: "Marketing Director",
            phone: "+00 000 000 000",
            email: "jordan@company.com",
            company: "Acme Corporation",
            topic: "Select a marketing solution"
          }}
          successText="Thank you for reaching out. Our team will contact you shortly."
          sendingText="Sending inquiry..."
          errorText="Unable to send. Please try again."
        />
      </div>
    </>
  );
}
