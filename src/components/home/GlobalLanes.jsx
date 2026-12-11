import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "../shared/SectionHeading";

const regions = [
  {
    name: "Africa",
    desc: "Strategic gateway through Egypt connecting North & Sub-Saharan Africa.",
    img: "/service-images/optimized/africa-lanes.webp",
    position: "center 35%",
    detail: "Alexandria, Port Said, Damietta, Suez — connecting to Mombasa, Lagos, Durban and beyond.",
  },
  {
    name: "Europe",
    desc: "Direct lanes to major European ports and inland destinations.",
    img: "/service-images/optimized/europe-lanes.webp",
    detail: "Rotterdam, Hamburg, Antwerp, Piraeus, Barcelona — regular sailings on major routes.",
  },
  {
    name: "Middle East",
    desc: "Extensive coverage of GCC, Levant, and wider MENA region.",
    img: "/service-images/optimized/middle-east-lanes.webp",
    detail: "Jeddah, Dubai, Aqaba, Beirut, Kuwait — air & sea with established carrier access.",
  },
  {
    name: "Asia",
    desc: "Strong connections to China, India, Southeast Asia, and beyond.",
    img: "/service-images/optimized/asia-lanes.webp",
    detail: "Shanghai, Singapore, Mumbai, Hong Kong — direct FCL & LCL services.",
  },
  {
    name: "Americas",
    desc: "North & South American routes via established transshipment hubs.",
    img: "/service-images/optimized/americas-lanes.webp",
    detail: "New York, Houston, Santos, Cartagena — dependable transshipment through major hubs.",
  },
];

export default function GlobalLanes() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-24 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          label="Global Reach"
          title="Connecting Trade Corridors"
          description="Our international partner network connects Egypt with major global trade corridors across sea and air."
        />

        {/* Region cards with original brighter photo gradient, vibrant red port highlights & hover top bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {regions.map((r, i) => (
            <motion.div
              key={r.name}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-2xl overflow-hidden cursor-default bg-primary"
              style={{ minHeight: "360px" }}
            >
              <img
                src={r.img}
                alt={`${r.name} freight trade lanes`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                style={{ objectPosition: r.position || "center" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/55 to-primary/15" />

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="w-5 h-px bg-accent mb-2" aria-hidden="true" />
                <h3 className="font-bold text-white text-lg mb-1">{r.name}</h3>
                <p className="text-sm text-white/80 leading-relaxed">{r.desc}</p>
                <p className="text-xs text-accent-bright font-medium mt-3 leading-relaxed">
                  {r.detail}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-0.5 bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
