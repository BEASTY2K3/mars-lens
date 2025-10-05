import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Book, Video, Code, Database } from "lucide-react";

export default function LearnPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-mars-dark via-black to-mars-brown">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="border-mars-red/50 text-white hover:bg-mars-red/20 mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-4xl font-bold text-white mb-4">
            Learn About <span className="text-mars-red">MarsLens</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Discover how to explore Mars with multimodal AI interactions
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <FeatureSection
            icon={<Book className="w-8 h-8" />}
            title="Input Modalities (4)"
            items={[
              "📝 Text Input: Natural language queries, coordinates, feature names",
              "🖼️ Image Input: Upload reference images, sketch-to-search",
              "🎤 Voice Input: Voice commands, dictation, multi-language",
              "👋 Gesture Input: Webcam hand tracking for kiosk mode",
            ]}
          />
          <FeatureSection
            icon={<Video className="w-8 h-8" />}
            title="Output Modalities (5)"
            items={[
              "👁️ Visual: Gigapixel viewer, 3D terrain, temporal animations",
              "📄 Text: AI descriptions, scientific reports, exports",
              "🔊 Audio: Text-to-speech narration, accessibility",
              "🎬 Video: Time-lapse, flythrough animations",
              "📊 Data: 3D models, GeoJSON, CSV exports",
            ]}
          />
        </div>

        {/* WOW Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">🌟 WOW Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "AI Curiosity Companion", desc: "Real-time conversational guide" },
              { title: "Mars Time Machine", desc: "Temporal slider for seasonal changes" },
              { title: "Neural Feature Detector", desc: "Real-time AI scanning" },
              { title: "Mars AR Explorer", desc: "Generate AR experiences" },
              { title: "Hypothesis Generator", desc: "AI-powered research suggestions" },
              { title: "Soundscape Synthesizer", desc: "Data sonification" },
              { title: "Cross-Planetary Comparator", desc: "Mars vs Earth geology" },
              { title: "Collaborative Network", desc: "Real-time multiplayer" },
              { title: "Route Planner", desc: "Rover mission planning" },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-card/30 backdrop-blur border border-mars-red/30 rounded-lg p-4 hover:border-mars-red transition-colors"
              >
                <h3 className="text-sm font-semibold text-white mb-1">{feature.title}</h3>
                <p className="text-xs text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">🛠️ Technology Stack</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <TechSection
              icon={<Code className="w-6 h-6" />}
              title="Frontend"
              items={[
                "Next.js 14 (App Router, TypeScript)",
                "shadcn/ui + Tailwind CSS",
                "Leaflet.js (Gigapixel tiles)",
                "React Three Fiber (3D)",
                "Zustand (State management)",
                "PWA (Offline support)",
              ]}
            />
            <TechSection
              icon={<Database className="w-6 h-6" />}
              title="Backend & AI"
              items={[
                "FastAPI (Python)",
                "GeoFoundation (IBM/NASA)",
                "Phi-3-Mini (Microsoft)",
                "LLaVA-1.6 (Vision-Language)",
                "PostgreSQL (Supabase)",
                "Cloudflare R2 (Storage)",
              ]}
            />
          </div>
        </div>

        {/* Getting Started */}
        <div className="bg-card/30 backdrop-blur border border-mars-orange/30 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Explore?</h2>
          <p className="text-gray-300 mb-6">
            Start your journey across the Martian surface with AI-powered exploration tools
          </p>
          <Link href="/explore">
            <Button size="lg" className="bg-mars-red hover:bg-mars-orange text-white">
              Launch Explorer
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}

function FeatureSection({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <div className="bg-card/30 backdrop-blur border border-mars-red/30 rounded-lg p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-mars-red">{icon}</div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="text-sm text-gray-300">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TechSection({ icon, title, items }: { icon: React.ReactNode; title: string; items: string[] }) {
  return (
    <div className="bg-card/30 backdrop-blur border border-mars-orange/30 rounded-lg p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-mars-orange">{icon}</div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="text-sm text-gray-300 flex items-center">
            <span className="w-1.5 h-1.5 bg-mars-orange rounded-full mr-2" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
