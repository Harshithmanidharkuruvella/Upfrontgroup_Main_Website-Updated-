import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { Building, Mail, Phone, MapPin, Send, CheckCircle2, ArrowRight, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { MagneticButton } from "@/components/ui/magnetic-button";

const contactSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().min(2, "Company / Startup name is required"),
  roleType: z.string({ required_error: "Please select an inquiry type" }),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const LOCATIONS = [
  {
    city: "New York",
    type: "Global Headquarters",
    address: "100 Park Avenue, Suite 2400",
    phone: "+1 (212) 555-0199",
    email: "ny@upfront.com"
  },
  {
    city: "London",
    type: "EMEA Region",
    address: "1 Canada Square, Canary Wharf",
    phone: "+44 20 7946 0958",
    email: "london@upfront.com"
  },
  {
    city: "Singapore",
    type: "APAC Region",
    address: "8 Marina View, Asia Square",
    phone: "+65 6789 0199",
    email: "singapore@upfront.com"
  }
];

export default function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [_, setLocation] = useLocation();

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      message: "",
    },
  });

  useEffect(() => {
    const search = window.location.search;
    if (search.includes('job=')) {
      form.setValue("roleType", "candidate");
    }
  }, [form]);

  const onSubmit = (data: z.infer<typeof contactSchema>) => {
    console.log(data);
    setTimeout(() => {
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  };

  return (
    <div className="w-full bg-background overflow-hidden">
      
      {/* Main Split Section */}
      <section className="min-h-screen grid lg:grid-cols-2 pt-20">
        
        {/* Left: Dramatic Dark Panel */}
        <div className="dark bg-[#0a1f2e] text-foreground p-12 md:p-24 flex flex-col justify-center relative overflow-hidden clip-diagonal lg:clip-none pb-32 lg:pb-24">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
              alt="Workspace" 
              className="w-full h-full object-cover opacity-10 mix-blend-screen"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a1f2e] to-transparent" />
          </div>
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none z-0" />
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-xl"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-12">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium tracking-wide uppercase text-white/80">Always Building</span>
            </div>

            <motion.h1 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl md:text-8xl font-display font-bold leading-none tracking-tighter mb-8"
            >
              Let's <br/><span className="text-accent italic font-light">Build.</span>
            </motion.h1>
            
            <p className="text-xl text-white/60 font-light leading-relaxed mb-16 max-w-md">
              Initiate a conversation with our partnership team regarding your startup vision, or explore internal roles.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-accent transition-colors rounded-full">
                  <Mail className="w-5 h-5 text-white/60 group-hover:text-accent transition-colors" />
                </div>
                <div>
                  <div className="text-sm font-bold text-accent uppercase tracking-widest mb-1">Founders & Partners</div>
                  <a href="mailto:build@upfront.com" className="text-xl font-display text-white hover:text-accent transition-colors">build@upfront.com</a>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-accent transition-colors rounded-full">
                  <Phone className="w-5 h-5 text-white/60 group-hover:text-accent transition-colors" />
                </div>
                <div>
                  <div className="text-sm font-bold text-accent uppercase tracking-widest mb-1">Global Desk</div>
                  <a href="tel:+12125550199" className="text-xl font-display text-white hover:text-accent transition-colors">+1 (212) 555-0199</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Form Panel */}
        <div className="bg-white p-12 md:p-24 flex flex-col justify-center relative min-h-[800px]">
          <div className="absolute inset-0 pattern-dots opacity-[0.03]" />
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10 max-w-xl w-full mx-auto lg:mx-0"
          >
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-secondary p-12 text-center border border-border flex flex-col items-center rounded-3xl"
                >
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8 shadow-sm border border-border">
                    <CheckCircle2 className="w-12 h-12 text-accent" />
                  </div>
                  <h3 className="text-4xl font-display font-bold mb-4 text-primary">Inquiry Received.</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                    Thank you for reaching out to UpFront. A senior builder or partner will review your details and contact you within 24 business hours.
                  </p>
                  <Button 
                    onClick={() => { setIsSuccess(false); form.reset(); }} 
                    className="h-14 px-8 bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold text-base transition-colors rounded-full"
                  >
                    Submit Another Inquiry
                  </Button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="mb-10">
                    <h2 className="text-3xl font-display font-bold text-primary mb-3">Start the Conversation</h2>
                    <p className="text-muted-foreground">All details regarding unreleased startups are kept strictly confidential.</p>
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                      
                      <div className="grid grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">First Name</FormLabel>
                              <FormControl>
                                <Input className="h-14 bg-secondary/50 border-transparent focus-visible:border-accent rounded-xl px-4" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Last Name</FormLabel>
                              <FormControl>
                                <Input className="h-14 bg-secondary/50 border-transparent focus-visible:border-accent rounded-xl px-4" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Email</FormLabel>
                            <FormControl>
                              <Input type="email" className="h-14 bg-secondary/50 border-transparent focus-visible:border-accent rounded-xl px-4" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Company / Ideal Name</FormLabel>
                            <FormControl>
                              <Input className="h-14 bg-secondary/50 border-transparent focus-visible:border-accent rounded-xl px-4" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="roleType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Nature of Inquiry</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-14 bg-secondary/50 border-transparent focus:border-accent rounded-xl px-4">
                                  <SelectValue placeholder="Select an option" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="rounded-xl border-border">
                                <SelectItem value="equity">Founder: I want an Equity Partner</SelectItem>
                                <SelectItem value="retainer">Founder: I need Retainer Support</SelectItem>
                                <SelectItem value="candidate">Candidate: Exploring Open Roles</SelectItem>
                                <SelectItem value="media">Media / Press Inquiry</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Message Details</FormLabel>
                            <FormControl>
                              <Textarea 
                                className="min-h-[160px] bg-secondary/50 border-transparent focus-visible:border-accent rounded-xl p-4 resize-none" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <MagneticButton className="w-full">
                        <Button 
                          type="submit" 
                          className="w-full h-16 bg-primary text-white font-bold text-lg hover:bg-accent transition-colors rounded-full group relative overflow-hidden"
                          disabled={form.formState.isSubmitting}
                        >
                          <div className="absolute inset-0 w-0 bg-accent transition-all duration-[250ms] ease-out group-hover:w-full" />
                          <span className="relative flex items-center justify-center gap-3">
                            {form.formState.isSubmitting ? (
                              "Sending..."
                            ) : (
                              <>Submit Details <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                            )}
                          </span>
                        </Button>
                      </MagneticButton>
                    </form>
                  </Form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="py-32 bg-secondary border-t border-border">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Our Presence</h2>
            <motion.h3 
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold text-primary"
            >
              Global Offices.
            </motion.h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {LOCATIONS.map((loc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-10 border border-border group hover-glow relative overflow-hidden rounded-2xl"
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                
                <div className="w-12 h-12 bg-secondary flex items-center justify-center mb-8 border border-border rounded-xl">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                
                <h4 className="text-3xl font-display font-bold text-primary mb-2">{loc.city}</h4>
                <div className="text-xs font-bold text-accent uppercase tracking-widest mb-8">{loc.type}</div>
                
                <div className="space-y-4 text-muted-foreground">
                  <p className="flex items-start">
                    <MapPin className="w-5 h-5 mr-3 text-primary flex-shrink-0" />
                    <span>{loc.address}</span>
                  </p>
                  <p className="flex items-center">
                    <Phone className="w-5 h-5 mr-3 text-primary flex-shrink-0" />
                    <span>{loc.phone}</span>
                  </p>
                  <p className="flex items-center">
                    <Mail className="w-5 h-5 mr-3 text-primary flex-shrink-0" />
                    <span>{loc.email}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
