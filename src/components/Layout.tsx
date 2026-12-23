import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Edwins Tree & Garden Services LLC"
          logoSrc="https://irp.cdn-website.com/944f002c/dms3rep/multi/opt/logo+%282%29-1920w.png"
          navItems={[
            {
              name: "Tree Services",
              href: "#platform"
            },
            {
              name: "Gallery",
              href: "#gallery-notch-cases"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "About Us",
              href: "#about"
            },
            {
              name: "Reviews",
              href: "#testimonial-notch-video-1"
            },
            {
              name: "FAQ",
              href: "#faq-lime-accordion-1"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Call 571-290-4958",
            href: "tel:571-290-4958"
          }}
          secondaryButton={{
            text: "Free Estimate",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Edwins Tree & Garden Services LLC"
          note="ISA Certified Arborist providing professional tree removal, pruning, health assessments, emergency tree care, stump grinding, and landscaping in Manassas, VA & Prince William County."
          columns={[
            {
              title: "Tree Services",
              links: [
                {
                  text: "Arborist Consultations",
                  href: "#platform"
                },
                {
                  text: "Tree Health Assessments",
                  href: "#platform"
                },
                {
                  text: "Emergency Tree Removal",
                  href: "#platform"
                },
                {
                  text: "Tree Pruning & Trimming",
                  href: "#platform"
                },
                {
                  text: "Stump Grinding & Planting",
                  href: "#platform"
                }
              ]
            },
            {
              title: "Service Areas",
              links: [
                {
                  text: "Manassas & Manassas Park",
                  href: "#contact"
                },
                {
                  text: "Gainesville & Bristow",
                  href: "#contact"
                },
                {
                  text: "Haymarket & Woodbridge",
                  href: "#contact"
                },
                {
                  text: "Centreville & Chantilly",
                  href: "#contact"
                },
                {
                  text: "Leesburg & Stafford, VA",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "Phone: 571-290-4958",
              href: "tel:571-290-4958"
            },
            {
              text: "Location: Manassas, VA",
              href: "#contact"
            }
          ]}
          copyright="© 2026 Edwins Tree & Garden Services LLC. All rights reserved."
          legal="24/7 Emergency Service | Licensed & Insured | ISA Certified Arborist"
        />
      </footer>
    </div>
  );
}
