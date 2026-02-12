"use client"
import { motion } from "framer-motion"

interface Props {
  title: string
  description: string
  github: string
  image: string
}

export default function ProjectCard({
  title,
  description,
  github,
  image
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="
        max-w-xs mx-auto
        bg-white/5 backdrop-blur-lg border border-white/10
        rounded-2xl overflow-hidden shadow-lg
        hover:ring-2 hover:ring-indigo-500 transition
      "
    >
      <div className="flex justify-center pt-4">
        <img
            src={image}
            className="w-40 h-28 object-cover rounded-lg border border-white/10"
        />
      </div>

      <div className="p-5 space-y-3">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-gray-300 text-sm leading-relaxed">{description}</p>

        <a
          href={github}
          target="_blank"
          className="inline-block text-indigo-400 hover:text-indigo-300"
        >
          View Source →
        </a>
      </div>
    </motion.div>
  )
}