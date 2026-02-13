import { Link, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Check, X, Sparkles, Star } from "lucide-react";
import { useUserStore } from "@/store/userStore";
import { cardsDatabase } from "../data/cards";

export default function Compare() {
  const navigate = useNavigate();
  const { compareCards, clearCompare, removeFromCompare } = useUserStore();

  const selectedCards = cardsDatabase.filter((card) => compareCards.includes(card.id));

  if (selectedCards.length < 2) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <Card className="max-w-lg mx-auto p-12 text-center">
            <h2 className="text-2xl font-bold mb-4">Select 2 Cards to Compare</h2>
            <p className="text-muted-foreground mb-6">
              Go back to suggestions and select two cards to compare their features side by side.
            </p>
            <Link to="/suggestions">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Suggestions
              </Button>
            </Link>
          </Card>
        </div>
      </Layout>
    );
  }

  const [card1, card2] = selectedCards;

  const networkColors: Record<string, string> = {
    visa: "bg-blue-600",
    mastercard: "bg-orange-500",
    rupay: "bg-green-600",
    amex: "bg-blue-800",
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(0)}L`;
    }
    return `₹${amount.toLocaleString()}`;
  };

  const comparisonRows = [
    { label: "Joining Fee", getValue: (c: typeof card1) => c.joiningFee === 0 ? "Free" : `₹${c.joiningFee}` },
    { label: "Annual Fee", getValue: (c: typeof card1) => c.annualFee === 0 ? "Free" : `₹${c.annualFee}` },
    { label: "Income Required", getValue: (c: typeof card1) => formatCurrency(c.incomeRequired) },
    { label: "Reward Rate", getValue: (c: typeof card1) => c.rewardPoints.rate },
    { label: "Card Network", getValue: (c: typeof card1) => c.cardNetwork.toUpperCase() },
    { label: "Credit Limit", getValue: (c: typeof card1) => c.creditLimit || "N/A" },
    { label: "Interest Rate", getValue: (c: typeof card1) => c.interestRate ? `${c.interestRate}% p.m.` : "N/A" },
    { label: "Forex Markup", getValue: (c: typeof card1) => c.forexMarkup !== undefined ? `${c.forexMarkup}%` : "N/A" },
    { label: "ATM Charges", getValue: (c: typeof card1) => c.atmCharges },
    { label: "Rating", getValue: (c: typeof card1) => `${c.reviews.rating} ★ (${c.reviews.count.toLocaleString()})` },
  ];

  // Determine which card is better for different categories
  const getBetterCard = (key: string) => {
    switch (key) {
      case "Joining Fee":
      case "Annual Fee":
        return card1.joiningFee <= card2.joiningFee ? 1 : 2;
      case "Income Required":
        return card1.incomeRequired <= card2.incomeRequired ? 1 : 2;
      case "Rating":
        return card1.reviews.rating >= card2.reviews.rating ? 1 : 2;
      case "Interest Rate":
        if (!card1.interestRate) return 2;
        if (!card2.interestRate) return 1;
        return card1.interestRate <= card2.interestRate ? 1 : 2;
      case "Forex Markup":
        if (card1.forexMarkup === undefined) return 2;
        if (card2.forexMarkup === undefined) return 1;
        return card1.forexMarkup <= card2.forexMarkup ? 1 : 2;
      default:
        return 0;
    }
  };

  // Generate tailor-made summary
  const getTailorMadeSummary = () => {
    const benefits1: string[] = [];
    const benefits2: string[] = [];

    if (card1.annualFee <= card2.annualFee) {
      benefits1.push("Lower annual cost");
    } else {
      benefits2.push("Lower annual cost");
    }

    if (card1.reviews.rating > card2.reviews.rating) {
      benefits1.push("Higher user satisfaction");
    } else if (card2.reviews.rating > card1.reviews.rating) {
      benefits2.push("Higher user satisfaction");
    }

    if (card1.features.length > card2.features.length) {
      benefits1.push("More features");
    } else if (card2.features.length > card1.features.length) {
      benefits2.push("More features");
    }

    if (card1.rewardPoints.redeemOptions.length > card2.rewardPoints.redeemOptions.length) {
      benefits1.push("More reward options");
    } else if (card2.rewardPoints.redeemOptions.length > card1.rewardPoints.redeemOptions.length) {
      benefits2.push("More reward options");
    }

    return { benefits1, benefits2 };
  };

  const summary = getTailorMadeSummary();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Card Comparison</h1>
            <p className="text-muted-foreground">Compare features side by side</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={clearCompare}>
              Clear Selection
            </Button>
            <Link to="/suggestions">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-left p-4 bg-muted/50 rounded-tl-lg"></th>
                <th className="p-4 bg-muted/50">
                  <Card className="border-primary/50">
                    <CardContent className="p-4 text-center">
                      <Badge className={`${networkColors[card1.cardNetwork]} text-primary-foreground mb-2`}>
                        {card1.cardNetwork.toUpperCase()}
                      </Badge>
                      <h3 className="font-semibold">{card1.name}</h3>
                      <p className="text-sm text-muted-foreground">{card1.bank}</p>
                    </CardContent>
                  </Card>
                </th>
                <th className="p-4 bg-muted/50 rounded-tr-lg">
                  <Card className="border-primary/50">
                    <CardContent className="p-4 text-center">
                      <Badge className={`${networkColors[card2.cardNetwork]} text-primary-foreground mb-2`}>
                        {card2.cardNetwork.toUpperCase()}
                      </Badge>
                      <h3 className="font-semibold">{card2.name}</h3>
                      <p className="text-sm text-muted-foreground">{card2.bank}</p>
                    </CardContent>
                  </Card>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, index) => {
                const better = getBetterCard(row.label);
                return (
                  <tr key={row.label} className={index % 2 === 0 ? "bg-muted/20" : ""}>
                    <td className="p-4 font-medium text-muted-foreground">{row.label}</td>
                    <td className={`p-4 text-center ${better === 1 ? "text-primary font-semibold" : ""}`}>
                      <div className="flex items-center justify-center gap-2">
                        {row.getValue(card1)}
                        {better === 1 && <Check className="h-4 w-4 text-primary" />}
                      </div>
                    </td>
                    <td className={`p-4 text-center ${better === 2 ? "text-primary font-semibold" : ""}`}>
                      <div className="flex items-center justify-center gap-2">
                        {row.getValue(card2)}
                        {better === 2 && <Check className="h-4 w-4 text-primary" />}
                      </div>
                    </td>
                  </tr>
                );
              })}

              {/* Features Row */}
              <tr className="bg-muted/20">
                <td className="p-4 font-medium text-muted-foreground align-top">Features</td>
                <td className="p-4">
                  <ul className="space-y-1">
                    {card1.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="p-4">
                  <ul className="space-y-1">
                    {card2.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>

              {/* Spending Categories Row */}
              <tr>
                <td className="p-4 font-medium text-muted-foreground align-top">Best For</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1.5">
                    {card1.spendingCategories.map((cat) => (
                      <Badge key={cat} variant="secondary" className="text-xs">{cat}</Badge>
                    ))}
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1.5">
                    {card2.spendingCategories.map((cat) => (
                      <Badge key={cat} variant="secondary" className="text-xs">{cat}</Badge>
                    ))}
                  </div>
                </td>
              </tr>

              {/* Benefits Row */}
              <tr className="bg-muted/20">
                <td className="p-4 font-medium text-muted-foreground align-top">Key Benefits</td>
                <td className="p-4">
                  <ul className="space-y-1">
                    {card1.benefits.slice(0, 4).map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="p-4">
                  <ul className="space-y-1">
                    {card2.benefits.slice(0, 4).map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>

              {/* Eligibility Row */}
              <tr>
                <td className="p-4 font-medium text-muted-foreground align-top">Eligibility</td>
                <td className="p-4">
                  <ul className="space-y-1">
                    {card1.eligibility.map((e) => (
                      <li key={e} className="text-sm">{e}</li>
                    ))}
                  </ul>
                </td>
                <td className="p-4">
                  <ul className="space-y-1">
                    {card2.eligibility.map((e) => (
                      <li key={e} className="text-sm">{e}</li>
                    ))}
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Tailor-Made Summary */}
        <Card className="mt-8 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Tailor-Made Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 rounded-lg bg-card border">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center">1</span>
                  {card1.name}
                </h4>
                <p className="text-sm text-muted-foreground mb-3">Best for:</p>
                <ul className="space-y-2">
                  {summary.benefits1.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      {b}
                    </li>
                  ))}
                  {card1.spendingCategories.slice(0, 2).map((cat) => (
                    <li key={cat} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      {cat} spending
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-card border">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <span className="h-6 w-6 rounded-full bg-primary text-primary-foreground text-sm flex items-center justify-center">2</span>
                  {card2.name}
                </h4>
                <p className="text-sm text-muted-foreground mb-3">Best for:</p>
                <ul className="space-y-2">
                  {summary.benefits2.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      {b}
                    </li>
                  ))}
                  {card2.spendingCategories.slice(0, 2).map((cat) => (
                    <li key={cat} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      {cat} spending
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
