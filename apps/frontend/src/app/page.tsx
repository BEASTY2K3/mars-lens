import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Rocket, Globe, Brain, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-mars-dark via-black to-mars-brown">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Globe className="w-24 h-24 text-mars-red animate-pulse" />
              <Rocket className="w-12 h-12 text-mars-orange absolute -top-2 -right-2" />
            </div>
          </div>
          <h1 className="text-6xl font-bold text-white mb-4">
            Mars<span className="text-mars-red">Lens</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Multimodal AI Mars Exploration Platform
          </p>
          <p className="text-gray-400 mb-12 max-w-3xl mx-auto">
            Explore NASA&apos;s massive gigapixel Mars datasets through voice, text, images, and gestures.
            Discover features, analyze changes, and unlock the secrets of the Red Planet.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/explore">
              <Button size="lg" className="bg-mars-red hover:bg-mars-orange text-white">
                Start Exploring
                <Rocket className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/learn">
              <Button size="lg" variant="outline" className="border-mars-red text-white hover:bg-mars-red/20">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <FeatureCard
            icon={<Brain className="w-8 h-8" />}
            title="AI-Powered"
            description="Real-time feature detection and semantic search with advanced AI models"
          />
          <FeatureCard
            icon={<Zap className="w-8 h-8" />}
            title="Multimodal Input"
            description="Voice, text, images, and gesture controls for seamless exploration"
          />
          <FeatureCard
            icon={<Globe className="w-8 h-8" />}
            title="Gigapixel Viewer"
            description="Smooth pan and zoom through massive Mars image datasets"
          />
          <FeatureCard
            icon={<Rocket className="w-8 h-8" />}
            title="Time Machine"
            description="Track seasonal changes and temporal patterns on Mars"
          />
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <StatCard number="10+" label="Gigapixel Images" />
          <StatCard number="6+" label="AI Models" />
          <StatCard number="4" label="Input Modalities" />
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-card/50 backdrop-blur border border-mars-red/30 rounded-lg p-6 hover:border-mars-red transition-colors">
      <div className="text-mars-red mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-400">{description}</p>
    </div>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="bg-card/30 backdrop-blur border border-mars-orange/30 rounded-lg p-6">
      <div className="text-4xl font-bold text-mars-red mb-2">{number}</div>
      <div className="text-gray-400">{label}</div>
    </div>
  );
}
