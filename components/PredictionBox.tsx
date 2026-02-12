"use client"
import { useState } from "react"
import { motion } from "framer-motion"

export default function PredictionBox() {
  const [id, setId] = useState("")
  const [result, setResult] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  const predict = async () => {
    if (!id) return
    setLoading(true)
    setResult(null)

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/predict/${id}`)
      const data = await res.json()
      setResult(data.abandonment_probability)
    } catch {
      alert("Backend not reachable")
    }

    setLoading(false)
  }

  const getColor = () => {
    if (result === null) return "bg-indigo-500"
    if (result < 0.4) return "bg-emerald-500"
    if (result < 0.7) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getLabel = () => {
    if (result === null) return ""
    if (result < 0.4) return "Low abandonment risk"
    if (result < 0.7) return "Moderate abandonment risk"
    return "High abandonment risk"
  }

  return (
    <div className="
      backdrop-blur-xl bg-white/5 border border-white/10
      rounded-3xl p-8 md:p-10 shadow-2xl space-y-6
      hover:ring-2 hover:ring-indigo-500 transition
    ">

      <h2 className="text-2xl font-semibold text-center">
        Live Prediction Demo
      </h2>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="number"
          placeholder="Enter Booking ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="
            flex-1 px-4 py-3 rounded-xl
            bg-black/40 border border-white/20
            focus:outline-none focus:ring-2 focus:ring-indigo-500
          "
        />

        <button
          onClick={predict}
          disabled={loading}
          className="
            px-6 py-3 rounded-xl font-medium
            bg-indigo-600 hover:bg-indigo-500
            transition disabled:opacity-50
          "
        >
          {loading ? "Predicting..." : "Predict"}
        </button>
      </div>

      {result !== null && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
            <div
              className={`h-full ${getColor()} transition-all`}
              style={{ width: `${result * 100}%` }}
            />
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">
              Abandonment Probability :-
            </span>

            <span className="text-lg font-semibold">
                " {(result * 100).toFixed(1)}% "
            </span>
          </div>

          <p className="text-sm text-gray-300 text-center">
            {getLabel()}
          </p>
        </motion.div>
      )}
    </div>
  )
}