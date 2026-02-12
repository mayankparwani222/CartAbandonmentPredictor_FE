import PredictionBox from "../components/PredictionBox"
import ProjectCard from "../components/ProjectCard"

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-16">

      <div className="max-w-6xl mx-auto space-y-16">

        {/* HERO */}
        <section className="
          backdrop-blur-xl bg-white/5 border border-white/10
          rounded-3xl p-10 md:p-14 shadow-2xl text-center
        ">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            AI Cart Abandonment
            <span className="block text-indigo-400">
              Prediction System
            </span>
          </h1>

          <p className="text-gray-300 mt-6 max-w-2xl mx-auto text-lg">
            End-to-end production-style ML system built with FastAPI,
            MySQL and Logistic Regression to predict customer drop-off
            probability in real-time.
          </p>

          <div className="mt-6 inline-block bg-indigo-500/10 text-indigo-400 px-5 py-2 rounded-full text-sm">
            Mayank Parwani · Machine Learning Engineer
          </div>
        </section>

        {/* LIVE DEMO */}
        <PredictionBox />

        {/* SYSTEM COMPONENTS */}
        <section>
          <h2 className="text-2xl font-semibold mb-8 text-center">
            System Architecture
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <ProjectCard
              title="Frontend"
              description="Next.js interactive UI for real-time predictions"
              github="https://github.com/yourusername/frontend"
              image="/sa.png"
            />

            <ProjectCard
              title="Backend API"
              description="FastAPI service serving trained ML model"
              github="https://github.com/yourusername/backend"
              image="/sa.png"
            />

            <ProjectCard
              title="Machine Learning"
              description="Feature engineering + Logistic Regression pipeline"
              github="https://github.com/yourusername/ml-model"
              image="/sa.png"
            />

          </div>
        </section>

      </div>
    </main>
  )
}