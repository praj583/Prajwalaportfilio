import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";

const skills = [
  "React", "TypeScript", "Node.js", "Next.js", "Tailwind CSS", 
  "PostgreSQL", "Firebase", "Gemini API", "Framer Motion", 
  "UI/UX Design", "Accessibility", "Performance Optimization"
];

export function About() {
  return (
    <section id="about" className="py-24 border-y border-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              <div className="absolute inset-0 border-2 border-primary translate-x-4 translate-y-4 rounded-2xl -z-10" />
              <img
                src="https://picsum.photos/seed/profile/600/600"
                alt="Profile"
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">
              ABOUT ME
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I’m a passionate and detail-oriented Full Stack Developer with a strong interest in building scalable and user-friendly applications.
              </p>
              <p>
                Based in Chennai, India, I focus on creating digital experiences that are not only functional but also accessible to everyone.
              </p>
              
              <div className="pt-6">
                <h3 className="text-foreground font-bold mb-4 text-sm uppercase tracking-widest">
                  Technical Arsenal
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="py-1 px-3">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              GET IN TOUCH
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Have a project in mind or just want to say hi? I'm always open to 
              discussing new opportunities and interesting ideas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-secondary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Email</h4>
                  <p className="text-muted-foreground">prajwaladeepaa@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-secondary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Location</h4>
                  <p className="text-muted-foreground">Chennai, India</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                      Name
                    </label>
                    <Input placeholder="John Doe" className="bg-secondary/50 border-none h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                      Email
                    </label>
                    <Input placeholder="john@example.com" type="email" className="bg-secondary/50 border-none h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                    Message
                  </label>
                  <Textarea 
                    placeholder="Tell me about your project..." 
                    className="bg-secondary/50 border-none min-h-[150px] resize-none" 
                  />
                </div>
                <Button size="lg" className="w-full md:w-auto px-12 rounded-full">
                  Send Message <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
