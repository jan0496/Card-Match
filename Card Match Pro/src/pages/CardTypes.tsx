import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUserStore } from "@/store/userStore";

const cardTypes = [
  {
    id: "credit",
    title: "Credit Card",
    description:
      "Borrow now, pay later. Earn rewards, cashback, and build your credit score.",
    icon: "💳",
  },
  {
    id: "debit",
    title: "Debit Card",
    description:
      "Spend directly from your bank account with full control and zero debt.",
    icon: "🏦",
  },
  {
    id: "forex",
    title: "Forex Card",
    description:
      "Designed for international travel with lower exchange rates and fees.",
    icon: "🌍",
  },
  {
    id: "business",
    title: "Business Card",
    description:
      "Manage business expenses, higher limits, GST tracking, and analytics.",
    icon: "💼",
  },
  {
    id: "prepaid",
    title: "Prepaid Card",
    description:
      "Load money in advance and spend safely without linking a bank account.",
    icon: "🎁",
  },
];

export default function CardTypes() {
  const navigate = useNavigate();
  const { setSelectedCardType } = useUserStore();

  const handleSelectType = (typeId: string) => {
    setSelectedCardType(typeId);
    navigate("/user-details"); // next step
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Choose Your Card Type
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Start with the kind of card you need. We’ll personalize the best match
            in the next steps.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cardTypes.map((card) => (
            <Card
              key={card.id}
              onClick={() => handleSelectType(card.id)}
              className="cursor-pointer bg-card hover:scale-105 transition-transform duration-300 border border-border"
            >
              <CardHeader>
                <div className="text-4xl mb-3">{card.icon}</div>
                <CardTitle>{card.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
