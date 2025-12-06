import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export function ContactSection() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#F5F1E8] to-[#FFFEF9]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-[#2D2D2D]">
            Get In <span className="text-[#7CB342]">Touch</span>
          </h2>
          <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
            Have questions? We{"'"}d love to hear from you. Send us a message and we{"'"}ll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Left Column - Contact Info */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-6 border-2 border-[#7CB342]/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#7CB342]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#7CB342]" />
                  </div>
                  <div>
                    <h3 className="text-xl text-[#2D2D2D] mb-2">Visit Us</h3>
                    <p className="text-[#6B6B6B]">
                      near Shridevi Hospital, Bhanu Sagar Talkies, Bhanunagar 
                      <br />
                      Kalyan West, Kalyan, Maharashtra 421301
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="p-6 border-2 border-[#7CB342]/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#FFC107]/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#FFC107]" />
                  </div>
                  <div>
                    <h3 className="text-xl text-[#2D2D2D] mb-2">Call Us</h3>
                    <p className="text-[#6B6B6B] mb-2">
                      Customer Service: +91 7038883111
                      <br />
                      Catering: +91 7038883111
                    </p>
                    <Button
                      size="sm"
                      className="bg-[#7CB342] hover:bg-[#689F38] text-white rounded-lg"
                    >
                      Call Now
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-6 border-2 border-[#7CB342]/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#E53935]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#E53935]" />
                  </div>
                  <div>
                    <h3 className="text-xl text-[#2D2D2D] mb-2">Email Us</h3>
                    <p className="text-[#6B6B6B]">
                      General: info@damdaarsandwich.com
                      <br />
                      Support: support@damdaarsandwich.com
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="p-6 border-2 border-[#7CB342]/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#8D6E63]/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#8D6E63]" />
                  </div>
                  <div>
                    <h3 className="text-xl text-[#2D2D2D] mb-2">Store Hours</h3>
                    <p className="text-[#6B6B6B]">
                      Monday - Friday: 8:00 AM - 10:00 PM
                      <br />
                      Saturday - Sunday: 9:00 AM - 11:00 PM
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 border-2 border-[#7CB342]/20">
              <h3 className="text-2xl text-[#2D2D2D] mb-6">Send Us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      required
                      className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342] mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      required
                      className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342] mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342] mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 7038883111"
                    className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342] mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="How can we help you?"
                    required
                    className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342] mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about your inquiry..."
                    rows={5}
                    required
                    className="rounded-xl border-2 border-[#7CB342]/20 focus:border-[#7CB342] mt-2"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#7CB342] hover:bg-[#689F38] text-white py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 max-w-6xl mx-auto"
        >
          <a
            href="https://www.google.com/maps/search/?api=1&query=Shridevi+Hospital,+Bhanu+Sagar+Talkies,+Bhanunagar,+Kalyan+West,+Thane,+Maharashtra+421301"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Card className="overflow-hidden border-2 border-[#7CB342]/20 cursor-pointer hover:shadow-lg transition-all">
              <div className="w-full h-[400px] bg-[#F5F1E8] flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-[#7CB342] mx-auto mb-4" />
                  <p className="text-[#6B6B6B]">Interactive Map Placeholder</p>
                  <p className="text-sm text-[#6B6B6B]">
                    near Shridevi Hospital, Bhanu Sagar Talkies, Bhanunagar, Kalyan West, Thane, Maharashtra 421301
                  </p>
               </div>
             </div>
           </Card>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
