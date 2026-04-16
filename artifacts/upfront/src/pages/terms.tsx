import { motion } from "framer-motion";

export default function Terms() {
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
              Terms of Service.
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
              Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the upfront.com website and the services operated by UpFront Executive Search ("us", "we", or "our").
            </p>

            <div className="space-y-12">
              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">1. Agreement to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service. These Terms apply to all visitors, users, and others who access or use the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">2. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  The Service and its original content, features, and functionality are and will remain the exclusive property of UpFront Executive Search and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of UpFront Executive Search.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">3. Confidentiality and Candidate Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  As an executive search firm, we handle highly sensitive and confidential information. By submitting your resume, curriculum vitae, or other professional details, you grant us the right to review, store, and process this information for the purpose of matching you with potential employment opportunities. We will not share your identifiable information with prospective employers without your explicit prior consent for each specific opportunity.
                </p>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Clients engaging our services will be subject to separate, binding Master Services Agreements (MSAs) and Non-Disclosure Agreements (NDAs) which supersede these general website terms regarding specific search execution and candidate confidentiality.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">4. Links to Other Web Sites</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our Service may contain links to third-party web sites or services that are not owned or controlled by UpFront Executive Search. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party web sites or services. You further acknowledge and agree that UpFront Executive Search shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods, or services available on or through any such web sites or services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">5. Disclaimer of Warranties</h2>
                <p className="text-muted-foreground leading-relaxed">
                  The Service is provided on an "AS IS" and "AS AVAILABLE" basis. UpFront Executive Search makes no representations or warranties of any kind, express or implied, as to the operation of their services, or the information, content, or materials included therein. You expressly agree that your use of these services, their content, and any services or items obtained from us is at your sole risk.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">6. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  In no event shall UpFront Executive Search, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service; (iii) any content obtained from the Service; and (iv) unauthorized access, use, or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence), or any other legal theory.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">7. Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms shall be governed and construed in accordance with the laws of the State of New York, United States, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights. If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining provisions of these Terms will remain in effect.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-display font-bold text-primary mb-4">8. Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right, at our sole discretion, to modify or replace these Terms at any time. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, please stop using the Service.
                </p>
              </section>
            </div>
            
            <div className="mt-16 pt-8 border-t border-border">
              <p className="text-muted-foreground">
                If you have any questions about these Terms, please contact us at <a href="mailto:legal@upfront.com" className="text-primary font-bold hover:text-accent transition-colors">legal@upfront.com</a>.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
