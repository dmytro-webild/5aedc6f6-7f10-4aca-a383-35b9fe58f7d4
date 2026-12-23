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
        brand="Edwins Tree & Garden"
      />

      <div id="home" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="home" data-scene>
        <ScreenWellHero
          label="ISA Certified Arborist • Manassas, VA & Prince William County"
          title="Tree Service in Manassas, Virginia & Prince William County"
          description="Led by ISA Certified Arborist Edwin Medina. Expert tree removal, pruning, health assessments, and 24/7 emergency care."
          primaryButton={{
            text: "Call 571-290-4958",
            href: "tel:571-290-4958"
          }}
          secondaryButton={{
            text: "Get a Free Estimate",
            href: "#contact"
          }}
          screens={[
            "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/Screen-Shot-2024-08-01-at-10.30.31-AM-1920w-7ad6441f-1920w.webp",
            "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/968A5B91-59A3-4C7A-A073-768E234089E2-1920w.jpeg",
            "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/2024-10-30-1920w.jpg",
            "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/442481647_958341142967134_6489897674026713576_n-1920w.jpg?jxl&v=jxl",
            "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/22c30c1d-3efd-489e-8d1a-20d76acf579b-1920w.jpg?jxl&v=jxl",
            "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/1-1bf9c145-1920w.jpg?jxl&v=jxl",
            "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/76cddb39-a6e8-413e-bec6-fbcc9c06f4b0-1920w.jpeg",
            "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/s2+-+2024-12-18T120846.398-1920w.jpg",
            "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/7a39c5b5-b5fe-4707-9d33-a3a2da7a7508-1920w.jpeg",
            "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/o+-+2024-12-18T124917.358-640w.jpg",
            "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/o+-+2024-12-18T124854.632-640w.jpg"
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Our Tree Care Services"
          title="Comprehensive Tree & Property Maintenance"
          description="From emergency tree removal to professional arborist consultations, we bring precision and safety to every job."
          items={[
            {
              label: "Arborist Care",
              title: "Arborist Consultations & Health Assessments",
              description: "Receive expert guidance on tree disease diagnosis, structural safety, and long-term vitality from an ISA Certified Arborist.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/2024-10-30-1920w.jpg?_wi=1",
              imageAlt: "Arborist inspecting tree health and foliage",
              cta: {
                text: "Schedule Consultation",
                href: "#contact"
              }
            },
            {
              label: "24/7 Response",
              title: "Emergency & Full Tree Removal",
              description: "Prompt, safe removal of hazardous or storm-damaged trees, using precision sectional lowering in tight residential quarters.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/Screen-Shot-2024-08-01-at-10.30.31-AM-1920w-7ad6441f-1920w.webp?_wi=1",
              imageAlt: "Tree service crew safely removing a large tree",
              cta: {
                text: "Call 571-290-4958",
                href: "tel:571-290-4958"
              }
            },
            {
              label: "Tree Care",
              title: "Tree Pruning, Trimming & Cabling",
              description: "Enhance crown structure, promote healthy regrowth, eliminate dangerous branches, and install cabling to support structural stability.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/442481647_958341142967134_6489897674026713576_n-1920w.jpg?jxl&v=jxl",
              imageAlt: "Professional tree trimming and pruning service",
              cta: {
                text: "Request Estimate",
                href: "#contact"
              }
            },
            {
              label: "Property Care",
              title: "Stump Grinding, Land Clearing & Lawn Care",
              description: "Efficiently grind stumps below ground level, clear brush for new projects, and maintain hardscaping, mowing, and snow removal.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/76cddb39-a6e8-413e-bec6-fbcc9c06f4b0-1920w.jpeg?_wi=1",
              imageAlt: "Stump grinding and property clearing operations",
              cta: {
                text: "Explore Services",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="gallery-notch-cases" data-webild-section="GalleryNotchCases" data-webild-section-id="GalleryNotchCases-1" data-section="gallery-notch-cases">
        <GalleryNotchCases
          label="Recent Projects"
          title="Tree Service & Property Transformation Portfolio"
          items={[
            {
              title: "Hazardous Tree Removal in Tight Quarters",
              tag: "Tree Removal",
              meta: "Safe & Precise",
              description: "Careful sectional lowering and complete tree removal near home structures in Manassas, VA, leaving the yard safe and immaculate.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/Screen-Shot-2024-08-01-at-10.30.31-AM-1920w-7ad6441f-1920w.webp?_wi=2",
              imageAlt: "Emergency tree removal in tight residential yard",
              href: "#contact"
            },
            {
              title: "Canopy Thinning & Crown Pruning",
              tag: "Tree Pruning",
              meta: "Certified Arborist",
              description: "Selective pruning to remove deadwood, increase airflow, and restore natural balance and shade to mature trees.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/968A5B91-59A3-4C7A-A073-768E234089E2-1920w.jpeg?_wi=1",
              imageAlt: "Professional tree crown pruning and trimming",
              href: "#contact"
            },
            {
              title: "Stump Grinding & Lawn Restoration",
              tag: "Stump Grinding",
              meta: "Below Surface",
              description: "Grinding stubborn tree stumps below ground level, backfilling, and preparing topsoil for fresh lawn growth.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/22c30c1d-3efd-489e-8d1a-20d76acf579b-1920w.jpg?jxl&v=jxl",
              imageAlt: "Stump grinding machinery removing tree stump",
              href: "#contact"
            },
            {
              title: "Land Clearing & Brush Removal",
              tag: "Land Clearing",
              meta: "Full Lot Clear",
              description: "Clearing thick brush, unwanted trees, and heavy debris to create a clean, usable canvas for landscaping.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/76cddb39-a6e8-413e-bec6-fbcc9c06f4b0-1920w.jpeg?_wi=2",
              imageAlt: "Heavy equipment clearing land and trees",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessStickyNotchSteps" data-webild-section-id="ProcessStickyNotchSteps-1" data-section="process" data-scene>
        <ProcessStickyNotchSteps
          label="Our Workflow"
          title="Our 4-Step Tree Service Process"
          description="A structured, safety-first approach to keeping your property clear, healthy, and pristine."
          items={[
            {
              title: "Free On-Site Assessment",
              description: "ISA Certified Arborist Edwin Medina evaluates your trees, assesses safety hazards, and gives you an honest, transparent estimate.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/2024-10-30-1920w.jpg?_wi=2",
              imageAlt: "Arborist inspecting tree and landscape"
            },
            {
              title: "Strategic Safety & Rigging",
              description: "We map out rigging paths, drop zones, and protective equipment to safeguard your home, driveway, and surrounding lawn.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/Screen-Shot-2024-08-01-at-10.30.31-AM-1920w-7ad6441f-1920w.webp?_wi=3",
              imageAlt: "Safety setup for tree care"
            },
            {
              title: "Expert Tree Climbing & Cutting",
              description: "Our certified climbers and grounds team perform sectional cutting, pruning, or complete removal with state-of-the-art tools.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/1-1bf9c145-1920w.jpg?jxl&v=jxl",
              imageAlt: "Tree climber working up in tree canopy"
            },
            {
              title: "Stump Grinding & Debris Cleanup",
              description: "We grind stumps below surface, haul away logs and branches, rake the lawn clean, and leave your property looking immaculate.",
              imageSrc: "https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/76cddb39-a6e8-413e-bec6-fbcc9c06f4b0-1920w.jpeg?_wi=3",
              imageAlt: "Thorough cleanup after tree service"
            }
          ]}
          stepText="Step"
        />
      </div>

      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about">
        <AboutCentredStatementLogos
          label="Why Choose Edwins Tree & Garden Services"
          title="Professional tree care and climbing expertise, led by ISA Certified Arborist Edwin Medina."
          items={[
            {
              name: "ISA Certified Arborist"
            },
            {
              name: "Certified Arborist Care"
            },
            {
              name: "BBB Accredited A+"
            },
            {
              name: "Top Rated Google Reviews"
            },
            {
              name: "HomeAdvisor Top Rated"
            },
            {
              name: "Angi Super Service Award"
            },
            {
              name: "Licensed & Fully Insured"
            }
          ]}
        />
      </div>

      <div id="testimonial-notch-video-1" data-webild-section="TestimonialNotchVideo" data-webild-section-id="TestimonialNotchVideo-1" data-section="testimonial-notch-video-1">
        <TestimonialNotchVideo
          label="What Our Customers Say"
          quote="Edwin and his team did an excellent job removing an overgrown tree, grinding the stump, and leveling/re-seeding the area. His team was very responsive and knowledgeable throughout the whole process!"
          name="Lindsay S."
          role="Verified Homeowner"
          company="Manassas, VA"
          avatarSrc="https://img.b2bpic.net/free-photo/happy-young-caucasian-brunette-woman-pink-clothes-looking-camera-outdoors-lifestyle-concept_197531-32598.jpg"
          imageSrc="https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/968A5B91-59A3-4C7A-A073-768E234089E2-1920w.jpeg?_wi=2"
          imageAlt="Edwins Tree & Garden project completed safely"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Got Questions?"
          title="Frequently Asked Questions"
          description="Everything you need to know about our tree removal, arborist consultations, and property services."
          contactLabel="Need Urgent Assistance?"
          contactTitle="Call 571-290-4958 for 24/7 Emergency Tree Removal in Prince William County & Northern VA."
          contactButton={{
            text: "Call 571-290-4958",
            href: "tel:571-290-4958"
          }}
          items={[
            {
              title: "What areas in Northern Virginia do you serve?",
              description: "We serve Manassas, Manassas Park, Gainesville, Bristow, Haymarket, Woodbridge, Dumfries, Centreville, Chantilly, Fairfax, Leesburg, and Stafford, VA."
            },
            {
              title: "What is the benefit of hiring an ISA Certified Arborist?",
              description: "ISA Certified Arborists possess verified expertise in tree biology, disease evaluation, safety standards, and proper pruning methods to keep your trees healthy and structural integrity sound."
            },
            {
              title: "Do you offer 24/7 Emergency Tree Removal?",
              description: "Yes! Hazardous trees and storm damage require fast action. We offer round-the-clock emergency service to safely clear dangerous trees from your roof, driveway, or power lines."
            },
            {
              title: "Are you licensed and insured?",
              description: "Yes, Edwins Tree & Garden Services LLC is fully licensed and insured, protecting both our team and your property on every job site."
            },
            {
              title: "Do you offer discounts for seniors, military, or first responders?",
              description: "Yes! We proudly offer special discounts for Military personnel, First Responders, and Senior Citizens."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Get a Free Estimate"
          title="Contact Edwins Tree & Garden Services LLC"
          description="Call us at 571-290-4958 or fill out the form below to request a free estimate on your tree care project."
          itemsTitle="Why Work With Us"
          items={[
            "ISA Certified Arborist (Edwin Medina)",
            "Professional arborist expertise & skilled tree climbing",
            "24/7 Emergency tree removal service",
            "BBB Accredited A+ & Top Rated Google Reviews",
            "Military, First Responder & Senior Discounts Available",
            "Fully licensed and insured in Virginia"
          ]}
          note="Fast Response: Call 571-290-4958"
          topics={[
            "Tree Removal & Emergency Service",
            "Tree Pruning & Trimming",
            "Arborist Consultation & Health Assessment",
            "Stump Grinding",
            "Land Clearing",
            "Hardscaping & Lawn Care"
          ]}
          submitText="Request Free Quote"
          labels={{
            name: "Your Name",
            role: "Property Type (Residential/Commercial)",
            phone: "Phone Number",
            email: "Email Address",
            company: "City / Location",
            topic: "Service Needed"
          }}
          placeholders={{
            name: "John Smith",
            role: "Residential Homeowner",
            phone: "571-290-4958",
            email: "jordan@company.com",
            company: "Manassas, VA",
            topic: "Select tree service"
          }}
          successText="Thank you for reaching out! We will contact you promptly to schedule your free quote."
          sendingText="Submitting quote request..."
          errorText="Unable to send. Please call us at 571-290-4958."
        />
      </div>
    </>
  );
}
