import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Target,
  Users,
  Shield,
  Lightbulb,
  Award,
  CreditCard,
} from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Personalization First",
    description:
      "We believe everyone deserves card recommendations tailored to their unique financial situation and spending habits.",
  },
  {
    icon: Shield,
    title: "Trust & Transparency",
    description:
      "We show you all fees, charges, and fine print upfront. No hidden surprises, no biased recommendations.",
  },
  {
    icon: Lightbulb,
    title: "Education Focused",
    description:
      "We don't just recommend cards—we help you understand them so you can make informed decisions.",
  },
  {
    icon: Users,
    title: "User-Centric Design",
    description:
      "Our platform is built for everyone, from first-time card users to seasoned credit veterans.",
  },
];

const team = [
  {
    name: "Financial Experts",
    short: "Certified professionals",
    description:
      "Vidheshkaran, the financial expert—turning raw numbers into sharp insights and guiding smarter money moves with calm precision.",
  },
  {
    name: "Tech Innovators",
    short: "AI & ML specialists",
    description:
      "Umayal Saravanan and Thoshini , the tech innovators—architecting the system, bending code into intelligence, and powering the project from idea to impact.",
  },
  {
    name: "Data Strategist",
    short: "Data engineer ",
    description:
      "Janaanii , the data strategist—shaping raw information into meaningful patterns that drive smart, evidence-backed decisions.",
  },
];

export default function About() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <CreditCard className="h-4 w-4" />
            About Card Match
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Your Personal
            <span className="text-gradient block mt-2">Card Advisor</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're on a mission to simplify the card selection process and help
            you find the perfect card that maximizes your rewards while fitting
            your lifestyle.
          </p>
        </div>

        {/* Mission */}
        <Card className="mb-16 overflow-hidden">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Our Mission
                </h2>
                <p className="text-muted-foreground mb-6">
                  In a world flooded with credit card options, choosing the right
                  one can feel overwhelming.
                </p>
                <p className="text-muted-foreground">
                  We analyze your income, spending patterns, and preferences to
                  recommend cards you're actually eligible for.
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 md:p-12 flex items-center justify-center">
                <div className="text-center">
                  <Award className="h-16 w-16 text-primary mx-auto mb-4" />
                  <div className="text-4xl font-bold text-primary mb-2">
                    50,000+
                  </div>
                  <p className="text-muted-foreground">
                    Users matched with their perfect card
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title}>
                <CardContent className="p-6">
                  <value.icon className="h-6 w-6 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team – UPDATED WITH POPUPS */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Our Team
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {team.map((member) => (
              <Dialog key={member.name}>
                <DialogTrigger asChild>
                  <Card className="cursor-pointer hover:border-primary transition">
                    <CardContent className="p-6 text-center">
                      <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                        <Users className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="font-semibold text-lg mb-1">
                        {member.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {member.short}
                      </p>
                    </CardContent>
                  </Card>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{member.name}</DialogTitle>
                    <DialogDescription>
                      {member.description}
                    </DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Start Your Card Journey Today
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Join thousands of users who've found their perfect card match.
            </p>
            <Link to="/card-types">
              <Button size="lg" className="gap-2">
                Find My Card <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
