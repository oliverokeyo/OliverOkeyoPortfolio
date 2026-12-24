"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa"

import { motion } from "motion/react"

const info = [
  {
    icon: <FaPhoneAlt />,
    title: "Phone",
    description: "+254 740311228",
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    description: "oliverokeyo21@gmail.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Address",
    description: "Kenya"
  },
];

const services = [
  { value: "est", label: "Web Development" },
  { value: "cst", label: "UI/UX Design" },
  { value: "mst", label: "Logo Design" },
];

const Contact = () => {
  // Opens the visitor's email app with the form details filled in
  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const service = services.find((item) => item.value === data.get("service"));

    const subject = `Portfolio enquiry: ${service?.label ?? "General"}`;
    const body = [
      `Name: ${data.get("firstName")} ${data.get("lastName")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone")}`,
      "",
      data.get("message"),
    ].join("\n");

    window.location.href = `mailto:oliverokeyo21@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="py-6"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-[30px]">
          {/* form */}
          <div className="xl:w-[54%] order-2 xl:order-none">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-10 bg-[#27272c] rounded-xl">
              <h3 className="text-4xl text-portfolio-accent">Let&apos;s work together</h3>
              <p className="text-white/60">Some text</p>
              {/* Input */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input type="text" name="firstName" placeholder="First Name" aria-label="First Name" autoComplete="given-name" required />
                <Input type="text" name="lastName" placeholder="Last Name" aria-label="Last Name" autoComplete="family-name" />
                <Input type="email" name="email" placeholder="Email Address" aria-label="Email Address" autoComplete="email" required />
                <Input type="tel" name="phone" placeholder="Phone Number" aria-label="Phone Number" autoComplete="tel" />
              </div>
              {/* Select */}
              <Select name="service" items={services}>
                <SelectTrigger className="w-full" aria-label="Service">
                  <SelectValue placeholder="Select a Service" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    <SelectLabel>Select a Service</SelectLabel>
                    {services.map((service) => (
                      <SelectItem key={service.value} value={service.value}>
                        {service.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              {/* textarea */}
              <Textarea className="h-[200px]" name="message" placeholder="Type Your Message Here" aria-label="Message" required />
              {/* Button */}
              <Button type="submit" size="md" className="max-w-40">
                Send Message
              </Button>
            </form>
          </div>
          {/* info */}
          <div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
            <ul className="flex flex-col gap-10">
              {info.map((item, index) => {
                return <li key={index} className="flex items-center gap-6">
                  <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#27272c] text-portfolio-accent rounded-md flex items-center justify-center">
                    <div className="text-[28px]">{item.icon}</div>
                  </div>
                  <div className="flex-1">
                    <p className="text-white/60">{item.title}</p>
                    <h3 className="text-xl">{item.description}</h3>
                  </div>
                </li>
              })}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  )
};

export default Contact;
