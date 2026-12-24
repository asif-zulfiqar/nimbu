import BusinessSection from "@/components/contact-us/BusinessSection";
import ContactHero from "@/components/contact-us/ContactHero";
import SpeakSection from "@/components/contact-us/SpeakSection";

export const metadata = {
  title: "Contact us",
  description:
    "Tell Nimbu about your business and the app you have in mind. Send a message, ask for a callback or plan a first call.",
};

const Contact = () => {
  return (
    <>
      <ContactHero />
      <SpeakSection />
      <BusinessSection />
    </>
  );
};

export default Contact;
