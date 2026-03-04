"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroSplitDualMedia from "@/components/sections/hero/HeroSplitDualMedia";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import FeatureCardMedia from "@/components/sections/feature/FeatureCardMedia";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import FaqSplitMedia from "@/components/sections/faq/FaqSplitMedia";
import ContactText from "@/components/sections/contact/ContactText";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="mediumLarge"
      background="none"
      cardStyle="gradient-bordered"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="solid"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Atlas Private Stays"
          navItems={[
            { name: "How It Works", id: "how-it-works" },
            { name: "Network", id: "network" },
            { name: "FAQ", id: "faq" },
            { name: "Request a Call", id: "contact" },
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDualMedia
          background={{ variant: "plain" }}
          tag="Luxury Privatization Desk"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          title="Curated Riads & Boutique Stays—Buy-Outs in 24 Hours"
          description="One request → 2–3 tailored options with confirmed availability and terms. For luxury travel agencies, DMCs, and incentive planners seeking premium group and private accommodations across Morocco."
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/luxury-resort-with-pool-arched-architecture_23-2152008241.jpg?_wi=1",              imageAlt: "Luxury Moroccan riad courtyard with fountains and traditional architecture"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-luxury-pillow-sofa_74190-2057.jpg?_wi=1",              imageAlt: "Premium boutique hotel in Marrakech"
            },
          ]}
          mediaAnimation="slide-up"
          rating={5}
          ratingText="24-hour response guarantee. 50+ UK/EU/GCC travel agencies trusted us in 2024."
          buttons={[
            { text: "Submit a Request", href: "#contact" },
            { text: "Request a Call", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="why-atlas" data-section="why-atlas">
        <TextSplitAbout
          title="Why Atlas"
          description={[
            "Speed & reliability matter when booking luxury group stays. Atlas operates a curated network of 12–25 room boutique riads and hotels, vetted for privacy, service quality, and buy-out capability across Marrakech, Fès, Essaouira, and beyond.",            "We handle availability matching, buy-out terms, meal plan negotiation, and contract standardization—so your client sees only the best options, within 24 hours, ready to decide.",            "No public pricing. No booking engine overhead. Just a dedicated privatization desk that understands the agency workflow and the luxury travel standard."
          ]}
          showBorder={false}
          useInvertedBackground={false}
          buttons={[{ text: "Learn More", href: "#how-it-works" }]}
        />
      </div>

      <div id="how-it-works" data-section="how-it-works">
        <FeatureCardMedia
          title="How It Works"
          description="A streamlined four-step process designed for seamless agency collaboration."
          tag="Our Process"
          features={[
            {
              id: "step-1",              tag: "Step 1",              title: "Submit Your Request",              description: "Tell us your client's travel type, dates, city preference, room count, and budget. Our short form captures everything we need.",              imageSrc: "http://img.b2bpic.net/free-vector/stopwatch-outline-moving-fast_78370-8142.jpg"
            },
            {
              id: "step-2",              tag: "Step 2",              title: "We Curate Options",              description: "Within 24 hours, we review availability across our network and present 2–3 properties that match your specifications exactly.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=c59am2"
            },
            {
              id: "step-3",              tag: "Step 3",              title: "Review Terms & Confirm",              description: "See full buy-out terms, meal plans, cancellation policies, and rates. Our standardized process makes comparison effortless.",              imageSrc: "http://img.b2bpic.net/free-photo/business-people-connecting-puzzle-pieces_53876-94721.jpg"
            },
            {
              id: "step-4",              tag: "Step 4",              title: "Book With Confidence",              description: "Finalize details with our team. We handle all coordination with the property, from rooming lists to special requirements.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=vzse31"
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="network" data-section="network">
        <ProductCardOne
          title="Curated Network"
          description="Featured properties across our core destinations. All available for group buy-outs, 12–25 rooms, with privacy and service standards tailored for luxury agencies."
          tag="Featured Properties"
          products={[
            {
              id: "marrakech-1",              name: "Marrakech Riad Collection",              price: "12–18 rooms",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-luxury-pillow-sofa_74190-2057.jpg?_wi=2"
            },
            {
              id: "fes-1",              name: "Fès Medina Mansion",              price: "14–22 rooms",              imageSrc: "http://img.b2bpic.net/free-photo/lamps-arab-restaurant_23-2147794377.jpg"
            },
            {
              id: "essaouira-1",              name: "Essaouira Coastal Boutique",              price: "16–20 rooms",              imageSrc: "http://img.b2bpic.net/free-photo/scenic-view-private-sandy-beach-with-sun-beds-parasokamy-sea-mountains-resort_146671-18838.jpg"
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "View Full Network", href: "#contact" }]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Leading Agencies"
          description="Atlas partners with luxury travel agencies, DMCs, and group travel specialists across the UK, EU, USA, and GCC markets."
          tag="Our Partners"
          names={[
            "Virtuoso",            "Travelink",            "Designtour",            "Mouse Travel",            "Journeys",            "Luxe Travel",            "Compass",            "Pinnacle"
          ]}
          logos={[
            "http://img.b2bpic.net/free-vector/green-logo-design_53876-91712.jpg",            "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=s9cg6t",            "http://img.b2bpic.net/free-vector/green-logo-design_53876-91712.jpg",            "http://img.b2bpic.net/free-vector/hand-drawn-travel-logo-collection_23-2148182555.jpg",            "http://img.b2bpic.net/free-vector/flat-travel-label-set_23-2149069151.jpg",            "http://img.b2bpic.net/free-vector/retro-art-deco-logo-design_1562-777.jpg",            "http://img.b2bpic.net/free-vector/north-star-logo-template_23-2149228464.jpg",            "http://img.b2bpic.net/free-vector/gradient-oasis-logo-template_23-2149402956.jpg"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",              name: "Sophie Laurent",              imageSrc: "http://img.b2bpic.net/free-photo/successful-businesswoman-ready-challenges_1163-4336.jpg"
            },
            {
              id: "2",              name: "James Mitchell",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=1"
            },
            {
              id: "3",              name: "Amira Al-Mansouri",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=2"
            },
            {
              id: "4",              name: "Diego Moreno",              imageSrc: "http://img.b2bpic.net/free-photo/businessman-smiling-camera_107420-95907.jpg"
            },
          ]}
          cardTitle="Over 100 group requests successfully curated across 20+ properties in 2024"
          cardTag="Verified by our partners"
          cardAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Get answers about our service, booking process, and terms."
          tag="Help & Support"
          faqs={[
            {
              id: "1",              title: "How fast can you respond to a request?",              content: "We guarantee a response within 24 hours with 2–3 curated property options, confirmed availability, and full buy-out terms."
            },
            {
              id: "2",              title: "What is the minimum and maximum room count?",              content: "We specialize in 12–25 room buy-outs across our network. Properties can often accommodate larger groups if requested in advance."
            },
            {
              id: "3",              title: "Do you handle multi-city trips?",              content: "Yes. We can coordinate buy-outs across Marrakech, Fès, Essaouira, Casablanca, and other destinations. Let us know your itinerary and we'll curate options for each leg."
            },
            {
              id: "4",              title: "Are rates publicly displayed?",              content: "No. Rates are shared privately upon request and depend on travel type, season, group size, and meal plan. This allows us to negotiate the best terms for your client."
            },
            {
              id: "5",              title: "What if our dates are flexible?",              content: "Flexibility often unlocks better availability and terms. In your request, let us know your date range, and we'll present options that optimize both pricing and property selection."
            },
            {
              id: "6",              title: "Do properties require a minimum spend or booking fee?",              content: "Minimums vary by property and season. Our job is to identify properties and terms that align with your client's budget. All conditions are transparent in the proposal."
            },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/luxury-resort-with-pool-arched-architecture_23-2152008241.jpg?_wi=2"
          imageAlt="Luxury Moroccan riad with traditional design"
          mediaAnimation="slide-up"
          mediaPosition="left"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to simplify group and private accommodations? Submit your request or schedule a call with our team today."
          animationType="entrance-slide"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          buttons={[
            { text: "Submit a Request", href: "#contact-form" },
            { text: "WhatsApp Us", href: "https://wa.me/212XXXXXXXXX" },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Product",              items: [
                { label: "How It Works", href: "#how-it-works" },
                { label: "Network", href: "#network" },
                { label: "FAQ", href: "#faq" },
              ],
            },
            {
              title: "Company",              items: [
                { label: "About Atlas", href: "#" },
                { label: "Contact", href: "#contact" },
                { label: "Careers", href: "#" },
              ],
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Data Protection", href: "#" },
              ],
            },
          ]}
          copyrightText="© 2025 Atlas Private Stays. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}
