import { motion } from "framer-motion";

export default function Privacy() {
  return (
    <div className="w-full bg-background overflow-hidden">
      
      {/* Header */}
      <section className="relative bg-[#020817] text-white pt-40 pb-24 clip-diagonal">
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
              <span className="text-sm font-medium tracking-wide uppercase text-white/80">Legal</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight tracking-tighter mb-6">
              Privacy Policy.
            </h1>
            <p className="text-xl text-white/60 font-light">Last Updated: October 1, 2024</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-white relative z-10">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="prose prose-lg prose-slate max-w-none">
            
            <p className="lead text-xl text-muted-foreground mb-12">
              At UpFront Executive Search, we are committed to protecting the privacy and security of our clients, candidates, and website visitors. This Privacy Policy outlines our practices concerning the collection, use, and disclosure of personal information.
            </p>

            <div className="space-y-12">
              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">1. Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We collect information that you voluntarily provide to us when you:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Submit your resume, curriculum vitae, or professional profile.</li>
                  <li>Inquire about our executive search or talent advisory services.</li>
                  <li>Subscribe to our newsletters or thought leadership publications.</li>
                  <li>Communicate with our partners or associates via email, phone, or in person.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  This information typically includes your name, contact details, employment history, educational background, compensation details, and professional references.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">2. How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect for the following core business purposes:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>To provide executive search and talent advisory services to our clients.</li>
                  <li>To match candidates with potential career opportunities.</li>
                  <li>To verify professional credentials, employment history, and references.</li>
                  <li>To communicate with you regarding specific mandates or general market insights.</li>
                  <li>To improve our website functionality and user experience.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">3. Disclosure of Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  <strong>Candidate Confidentiality is Absolute:</strong> We will never disclose your personally identifiable information to a prospective employer or any third party without your explicit, prior consent for that specific opportunity.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Once consent is granted, we may share your professional profile with the specific client organization retaining our services. We do not sell, rent, or lease your personal information to third parties for marketing purposes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">4. Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement robust, industry-standard technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">5. Data Retention</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We retain personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. For candidates, we may retain your professional profile in our proprietary database to notify you of future opportunities, subject to your right to request deletion.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">6. Your Rights</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Depending on your jurisdiction (such as under the GDPR or CCPA), you may have specific rights regarding your personal information, including the right to:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Access the personal data we hold about you.</li>
                  <li>Request correction of inaccurate or incomplete data.</li>
                  <li>Request the deletion or removal of your personal data ("Right to be Forgotten").</li>
                  <li>Object to or restrict the processing of your data.</li>
                  <li>Request data portability.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">7. Third-Party Websites</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our website may contain links to external sites not operated by us. We are not responsible for the privacy practices or the content of such third-party websites. We encourage you to review the privacy policies of any site you visit.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">8. Updates to this Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. We will notify you of any material changes by posting the new policy on this page and updating the "Last Updated" date.
                </p>
              </section>
            </div>
            
            <div className="mt-16 pt-8 border-t border-border">
              <h3 className="text-xl font-display font-bold text-primary mb-4">Contact Us</h3>
              <p className="text-muted-foreground">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Data Protection Officer at <a href="mailto:privacy@upfront.com" className="text-primary font-bold hover:text-accent transition-colors">privacy@upfront.com</a> or via mail at:
              </p>
              <address className="not-italic mt-4 text-muted-foreground">
                UpFront Executive Search<br />
                Attn: Legal & Compliance<br />
                100 Park Avenue, Suite 2400<br />
                New York, NY 10017
              </address>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
