import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  CreditCard,
  Shield,
  Zap,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { spendingCategories } from "../data/cards";
import heroBg from "@/assets/hero-bg.jpg";

const features = [
  {
    icon: Target,
    title: "Personalized Matches",
    description:
      "Get card recommendations based on your income, spending habits, and financial goals.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "Your data is never shared. We only use it to find your perfect card match.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description:
      "Complete a quick questionnaire and get matched with suitable cards in seconds.",
  },
  {
    icon: TrendingUp,
    title: "Maximize Rewards",
    description:
      "Find cards that offer the best rewards for your spending categories.",
  },
];

const stats = [
  { value: "500+", label: "Cards Analyzed" },
  { value: "50K+", label: "Happy Users" },
  { value: "98%", label: "Match Accuracy" },
  { value: "24/7", label: "AI Support" },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
              <CreditCard className="h-4 w-4" />
              Your Personal Card Advisor
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              Find Your Perfect
              <span className="text-gradient block mt-2">Card Match</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Stop guessing which card is right for you. Our AI-powered platform
              analyzes your spending habits and recommends the most rewarding
              cards tailored to your lifestyle.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/card-types">
                <Button size="lg" className="text-lg px-8 py-6">
                  Find My Card
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/education">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6 text-white">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-primary">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardContent className="p-6">
                <feature.icon className="h-6 w-6 text-primary mb-4" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Card Types Preview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {spendingCategories.slice(0, 3).map((type) => (
              <Card key={type.id}>
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{type.icon}</div>
                  <h3 className="font-semibold text-xl mb-2">
                    {type.label}
                  </h3>
                  <Link to="/card-types">
                    <Button variant="ghost" className="p-0">
                      Learn more <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-primary/10">
            <CardContent className="p-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Users className="h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-xl font-bold">
                    Ready to Find Your Match?
                  </h3>
                  <p className="text-muted-foreground">
                    Join thousands who found their perfect card.
                  </p>
                </div>
              </div>
              <Link to="/card-types">
                <Button size="lg">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
