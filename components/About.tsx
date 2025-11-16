"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Palette, Lightbulb, Rocket } from "lucide-react"

export default function About() {
  const skills = [
    { name: "HTML/CSS", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React", level: 80 },
    { name: "Next.js", level: 75 },
    { name: "TypeScript", level: 70 },
    { name: "Node.js", level: 65 },
  ]

  const services = [
    {
      icon: <Code className="h-8 w-8" />,
      title: "Web Development",
      description: "Building responsive, fast, and accessible websites using modern technologies.",
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "UI/UX Design",
      description: "Creating intuitive and visually appealing user interfaces and experiences.",
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Consultation",
      description: "Providing expert advice on web technologies and development strategies.",
    },
    {
      icon: <Rocket className="h-8 w-8" />,
      title: "Performance Optimization",
      description: "Improving website speed and performance for better user experience.",
    },
  ]

  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="heading mb-4">About Me</h2>
          <p className="subheading max-w-2xl mx-auto">
            I'm a passionate web developer with a focus on creating beautiful, functional, and user-friendly websites.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image src="/placeholder.svg?height=800&width=600" alt="Profile" fill className="object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">Hi, I'm Anjali, a Web Developer based in India</h3>
            <p className="mb-4 text-muted-foreground">
              With over 5 years of experience in web development, I specialize in creating modern and responsive
              websites that provide an excellent user experience. I'm passionate about clean code, accessibility, and
              performance optimization.
            </p>
            <p className="mb-6 text-muted-foreground">
              My journey in web development started with HTML and CSS, and I've since expanded my skills to include
              JavaScript, React, Next.js, and various other technologies. I enjoy solving complex problems and
              continuously learning new skills to stay at the forefront of web development.
            </p>

            <div className="space-y-4">
              {skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${skill.level}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">Services I Offer</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="pt-6">
                    <div className="mb-4 text-primary">{service.icon}</div>
                    <h4 className="text-xl font-semibold mb-2">{service.title}</h4>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

