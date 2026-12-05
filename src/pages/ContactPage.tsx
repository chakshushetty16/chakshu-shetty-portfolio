import { ContactSection } from '../components/contact/ContactSection';
import { SectionHeader } from '../components/shared/SectionHeader';

export function ContactPage() {
  return (
    <div className="bg-[#060913] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Get in Touch"
          description="Available for software engineering, AI engineering, and product management internships or collaborative projects."
        />
        <div className="mt-10">
          <ContactSection />
        </div>
      </div>
    </div>
  );
}
