import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Vision Marketing + Advertising"
          navItems={[
            {
              name: "Services",
              href: "#platform"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Schedule a Consultation",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Services",
            href: "#platform"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Vision Marketing + Advertising"
          note="Strategic digital marketing, creative solutions, and data-driven advertising designed for measurable business growth."
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Google Ads Management",
                  href: "#platform"
                },
                {
                  text: "SEO & Web Development",
                  href: "#platform"
                },
                {
                  text: "Social Media Strategy",
                  href: "#platform"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Our Four-Step Process",
                  href: "#process"
                },
                {
                  text: "Schedule a Consultation",
                  href: "#contact"
                }
              ]
            }
          ]}
          socialsTitle="Social Media"
          socials={[
            {
              text: "LinkedIn",
              href: "https://www.linkedin.com/in/vilarroel-enterprises-llc-undefined-aa99a2459/"
            },
            {
              text: "YouTube",
              href: "https://www.youtube.com/channel/UCbN9AlSwWyv1rPddduFv9RQ"
            },
            {
              text: "Instagram",
              href: "https://www.instagram.com/visionyourmedia/"
            }
          ]}
          copyright="© 2026 Vision Marketing + Advertising. All rights reserved."
          legal="Privacy Policy, Terms of Service"
        />
      </footer>
    </div>
  );
}
