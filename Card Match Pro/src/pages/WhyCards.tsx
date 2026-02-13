import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CreditCard, ShieldCheck, Zap, BarChart3, Users, Award, Target, TrendingUp } from "lucide-react";

const reasons = [
  {
    icon: TrendingUp,
    title: "Build Credit History",
    description: "Regular, responsible card use helps establish and improve your credit score, which is essential for loans and mortgages.",
    benefit: "Higher loan eligibility",
  },
  {
    icon: ShieldCheck,
    title: "Purchase Protection",
    description: "Many cards offer buyer protection, extended warranties, and fraud protection that cash purchases don't provide.",
    benefit: "Secure transactions",
  },
  {
    icon: Zap,
    title: "Instant EMI Options",
    description: "Convert large purchases into affordable monthly installments without applying for a separate loan.",
    benefit: "Flexible payments",
  },
  {
    icon: Award,
    title: "Earn Rewards",
    description: "Get cashback, travel miles, or reward points on everyday spending. Why not earn while you spend?",
    benefit: "Free money back",
  },
  {
    icon: BarChart3,
    title: "Track Expenses",
    description: "Monthly statements provide a clear record of your spending, making budgeting and tax filing easier.",
    benefit: "Financial clarity",
  },
  {
    icon: Target,
    title: "Emergency Backup",
    description: "A credit card provides a financial safety net for unexpected expenses when you need funds quickly.",
    benefit: "Peace of mind",
  },
];

const stats = [
  { value: "85%", label: "of premium purchases are on cards" },
  { value: "₹15L", label: "average credit limit for high scorers" },
  { value: "5%+", label: "cashback on select categories" },
  { value: "0%", label: "liability on fraudulent transactions" },
];

export default function WhyCards() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <CreditCard className="h-4 w-4" />
            Card Benefits
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Why You Need a Card</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            In today's digital economy, having the right card is essential for building credit, earning rewards, and managing finances smartly.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reasons.map((reason) => (
            <Card key={reason.title} className="group hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <reason.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{reason.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{reason.description}</p>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {reason.benefit}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Comparison: With vs Without Card */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-center">Life With vs Without a Card</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 rounded-lg bg-primary/5 border border-primary/20">
                <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  With a Card
                </h4>
                <ul className="space-y-3">
                  {[
                    "Build credit score for future loans",
                    "Earn rewards on every purchase",
                    "Interest-free period up to 50 days",
                    "EMI options for large purchases",
                    "Fraud protection & zero liability",
                    "Exclusive offers & discounts",
                    "Digital payment convenience",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-lg bg-muted/50 border border-border">
                <h4 className="font-semibold text-lg mb-4 flex items-center gap-2 text-muted-foreground">
                  <Users className="h-5 w-5" />
                  Without a Card
                </h4>
                <ul className="space-y-3">
                  {[
                    "No credit history building",
                    "Missing out on cashback & rewards",
                    "Full payment required upfront",
                    "No EMI flexibility",
                    "Cash loss risk in theft",
                    "No exclusive member benefits",
                    "Limited online payment options",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-2 w-2 rounded-full bg-muted-foreground/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Find Your Perfect Card?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Take our quick questionnaire and get personalized card recommendations based on your income, spending habits, and financial goals.
            </p>
            <Link to="/card-types">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
