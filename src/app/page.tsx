"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import ProductCardSeven from '@/components/sections/product/ProductCardSeven';
import AboutShowcase from '@/components/sections/about/AboutShowcase';
import TeamCardTen from '@/components/sections/team/TeamCardTen';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Coffee, Sparkles, Heart, Star, HelpCircle } from 'lucide-react';

export default function BrewHavenPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="medium"
      sizing="largeSizeMediumTitles"
      background="animatedGrid"
      cardStyle="spotlight"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Brew Haven"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873321966-v7m8codt.jpg"
          logoAlt="Brew Haven Coffee Shop Logo"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Menu", id: "products" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Brew Haven Coffee Shop"
          description="Discover premium specialty coffee crafted by passionate baristas. From single-origin espresso to artisan pastries, we create the perfect moment in every cup."
          tag="Specialty Coffee Roastery"
          tagIcon={Coffee}
          kpis={[
            { value: "500+", label: "Daily Visitors" },
            { value: "50+", label: "Coffee Blends" },
            { value: "15 Years", label: "Brewing Excellence" }
          ]}
          buttons={[
            { text: "Explore Menu", href: "products" },
            { text: "Visit Us", href: "contact" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873323342-ur3wzfcx.jpg"
          imageAlt="Brew Haven Coffee Shop Interior"
          imagePosition="right"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardSeven
          title="Featured Coffee Selections"
          description="Our most popular specialty drinks crafted with precision and passion"
          tag="Menu Highlights"
          tagIcon={Sparkles}
          products={[
            {
              id: "1",
              name: "Signature Espresso",
              price: "$4.50",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873324782-2avecro6.jpg",
              imageAlt: "Signature Espresso with latte art"
            },
            {
              id: "2",
              name: "Creamy Cappuccino",
              price: "$5.25",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873326715-azuz56yy.jpg",
              imageAlt: "Rich cappuccino with perfect foam"
            },
            {
              id: "3",
              name: "Cold Brew Classic",
              price: "$4.75",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873328054-5wgwnzla.jpg",
              imageAlt: "Refreshing cold brew coffee"
            },
            {
              id: "4",
              name: "Buttery Croissant",
              price: "$3.95",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873330082-0s7jpmcr.jpg",
              imageAlt: "Fresh baked croissant"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          textboxLayout="default"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="about" data-section="about">
        <AboutShowcase
          title="Our Coffee Story"
          description="Brew Haven started with a simple mission: to bring world-class specialty coffee to our community. Every bean is carefully sourced and roasted to perfection."
          tag="About Us"
          tagIcon={Heart}
          useCappedBorderRadius={true}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          leftItem={{
            title: "Premium Sourcing",
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873331878-slb0cgo8.jpg",
            imageAlt: "Premium roasted coffee beans"
          }}
          rightItem={{
            title: "Expert Craftsmanship",
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873333161-09x6v566.jpg",
            imageAlt: "Professional barista crafting coffee"
          }}
          centerImageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873334592-pgk79h45.jpg"
          centerImageAlt="Coffee shop community gathering"
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardTen
          title="Meet the Brew Haven Team"
          tag="Our Baristas"
          members={[
            {
              id: "1",
              name: "Alex Martinez",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873336136-0ylnx189.jpg",
              imageAlt: "Alex Martinez, Head Barista"
            },
            {
              id: "2",
              name: "Sarah Chen",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873337663-ahlhxtbc.jpg",
              imageAlt: "Sarah Chen, Owner and Founder"
            },
            {
              id: "3",
              name: "James Wilson",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873339176-z0368x4m.jpg",
              imageAlt: "James Wilson, Pastry Chef"
            }
          ]}
          memberVariant="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Customer Love Stories"
          description="Real stories from the coffee enthusiasts who make Brew Haven special"
          tag="Testimonials"
          tagIcon={Star}
          variant="card"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              id: "1",
              title: "My Daily Ritual",
              quote: "I've been coming here every morning for two years. The quality is consistent, the baristas remember my order, and the atmosphere is unbeatable. Brew Haven is more than a coffee shop - it's a second home.",
              name: "Maria Rodriguez",
              role: "Regular Customer",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873340631-75d3hvgr.jpg",
              imageAlt: "Maria Rodriguez"
            },
            {
              id: "2",
              title: "Best Espresso in Town",
              quote: "As a coffee purist, I'm picky. Brew Haven's single-origin espresso blends are exceptional. The attention to detail in every shot is remarkable.",
              name: "David Thompson",
              role: "Coffee Enthusiast",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873341968-853f0kbh.jpg",
              imageAlt: "David Thompson"
            },
            {
              id: "3",
              title: "Perfect for Remote Work",
              quote: "The WiFi is reliable, the seating is comfortable, and the coffee keeps me going through long work sessions. Plus the pastries are absolutely delicious!",
              name: "Jennifer Park",
              role: "Freelance Designer",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873343413-jkjxysrq.jpg",
              imageAlt: "Jennifer Park"
            },
            {
              id: "4",
              title: "Community Hub",
              quote: "Brew Haven isn't just about coffee - it's where our community gathers. I've made friends here, attended events, and feel genuinely welcomed every single time.",
              name: "Marcus Johnson",
              role: "Loyal Customer",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873344629-a1l2bx6e.jpg",
              imageAlt: "Marcus Johnson"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Everything you need to know about Brew Haven"
          tag="Help"
          tagIcon={HelpCircle}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873323342-ur3wzfcx.jpg"
          imageAlt="Brew Haven Coffee Shop"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          mediaPosition="left"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "What are your operating hours?",
              content: "We're open Monday through Friday from 6 AM to 6 PM, Saturday 7 AM to 5 PM, and Sunday 8 AM to 4 PM. We're closed on major holidays."
            },
            {
              id: "2",
              title: "Do you offer catering services?",
              content: "Yes! We provide coffee catering for events, meetings, and gatherings. Contact us for custom quotes and menu options tailored to your needs."
            },
            {
              id: "3",
              title: "Can I buy whole bean coffee?",
              content: "Absolutely! We sell our signature blends and single-origin coffees in 1lb and 5lb bags. Ask our baristas for recommendations based on your brewing method."
            },
            {
              id: "4",
              title: "Do you have a loyalty program?",
              content: "Yes! Join our Brew Haven Rewards program and earn points on every purchase. Get a free drink after every 10 purchases."
            },
            {
              id: "5",
              title: "Are there vegan options available?",
              content: "We offer oat milk, almond milk, coconut milk, and soy milk as alternatives. All our pastries are clearly marked for dietary restrictions."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Get In Touch"
          description="Have questions or want to schedule a private event? Reach out to us and we'll get back to you within 24 hours."
          useInvertedBackground="noInvert"
          buttonText="Send Message"
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true },
            { name: "subject", type: "text", placeholder: "Subject", required: true }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us what you're thinking...",
            rows: 5,
            required: true
          }}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1764873321966-v7m8codt.jpg"
          copyrightText="© 2025 Brew Haven Coffee Shop | Crafting Excellence One Cup at a Time"
          columns={[
            {
              title: "Hours",
              items: [
                { label: "Mon-Fri", href: "" },
                { label: "6:00 AM - 6:00 PM", href: "" },
                { label: "Sat", href: "" },
                { label: "7:00 AM - 5:00 PM", href: "" },
                { label: "Sun", href: "" },
                { label: "8:00 AM - 4:00 PM", href: "" }
              ]
            },
            {
              title: "Location",
              items: [
                { label: "123 Coffee Street", href: "" },
                { label: "Downtown District", href: "" },
                { label: "Phone: (555) 123-4567", href: "" },
                { label: "Email: hello@brewhaven.com", href: "" }
              ]
            },
            {
              title: "Connect",
              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Twitter", href: "https://twitter.com" },
                { label: "Newsletter", href: "contact" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}