import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { BookOpen, HelpCircle, CheckCircle2, AlertTriangle, Lightbulb, CreditCard } from "lucide-react";

const terms = [
  {
    term: "APR (Annual Percentage Rate)",
    definition: "The yearly interest rate charged on outstanding balances. This includes the base interest rate plus any fees, giving you the true cost of borrowing.",
  },
  {
    term: "Credit Limit",
    definition: "The maximum amount you can borrow on your credit card. This is set by the bank based on your income and credit history.",
  },
  {
    term: "Minimum Due",
    definition: "The smallest amount you must pay by the due date to keep your account in good standing. Paying only this amount will result in interest charges on the remaining balance.",
  },
  {
    term: "Billing Cycle",
    definition: "The period between two billing statements, usually 28-31 days. All transactions during this period appear on your monthly statement.",
  },
  {
    term: "Grace Period",
    definition: "The time between your statement date and payment due date (usually 21-25 days) when you can pay without interest charges if you pay in full.",
  },
  {
    term: "Cash Advance",
    definition: "Withdrawing cash from your credit card at an ATM. This typically incurs higher fees and interest that starts immediately (no grace period).",
  },
  {
    term: "Balance Transfer",
    definition: "Moving debt from one credit card to another, usually to take advantage of lower interest rates or promotional offers.",
  },
  {
    term: "Forex Markup",
    definition: "The percentage fee charged on foreign currency transactions. Lower markup means less cost when shopping or traveling abroad.",
  },
  {
    term: "Reward Points",
    definition: "Points earned on card spending that can be redeemed for cashback, products, travel, or vouchers. Different cards offer different earning rates.",
  },
  {
    term: "Annual Fee",
    definition: "A yearly charge for having the card. Premium cards with better benefits typically have higher annual fees, while basic cards may be fee-free.",
  },
];

const checklist = [
  {
    category: "Fees & Charges",
    icon: "💰",
    items: [
      "Annual fee and joining fee",
      "Interest rate (APR) on balances",
      "Foreign transaction fees",
      "Late payment charges",
      "Cash advance fees",
    ],
  },
  {
    category: "Rewards & Benefits",
    icon: "🎁",
    items: [
      "Reward rate and earning structure",
      "Categories with bonus rewards",
      "Redemption options and value",
      "Lounge access and travel perks",
      "Insurance and protection benefits",
    ],
  },
  {
    category: "Eligibility",
    icon: "✅",
    items: [
      "Minimum income requirement",
      "Credit score needed",
      "Age requirements",
      "Employment type accepted",
      "Documents needed",
    ],
  },
  {
    category: "Card Features",
    icon: "💳",
    items: [
      "Contactless payment support",
      "Mobile wallet compatibility",
      "EMI conversion options",
      "Card network acceptance",
      "Add-on card options",
    ],
  },
];

const tips = [
  {
    title: "Pay Full Balance Monthly",
    description: "Always pay your full statement balance to avoid interest charges. If you can't, pay more than the minimum due.",
    type: "success",
  },
  {
    title: "Match Card to Spending",
    description: "Choose a card that rewards your primary spending categories. If you travel often, get a travel card. Shop a lot? Get a shopping rewards card.",
    type: "success",
  },
  {
    title: "Avoid Cash Advances",
    description: "Cash advances come with high fees and immediate interest. Use your debit card for cash withdrawals instead.",
    type: "warning",
  },
  {
    title: "Track Your Due Dates",
    description: "Set reminders for payment due dates. Late payments hurt your credit score and incur penalty charges.",
    type: "success",
  },
  {
    title: "Check Annual Fee Value",
    description: "If your card has an annual fee, make sure the rewards and benefits exceed the fee. Otherwise, consider a no-fee alternative.",
    type: "success",
  },
  {
    title: "Don't Max Out Your Card",
    description: "Try to use less than 30% of your credit limit. High utilization can negatively impact your credit score.",
    type: "warning",
  },
];

export default function Education() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <BookOpen className="h-4 w-4" />
            Card Education Center
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Learn About Cards</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Understanding card terminology and best practices will help you make smarter financial decisions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Terminology Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-primary" />
                  Card Terminology
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {terms.map((item, index) => (
                    <AccordionItem key={index} value={`term-${index}`}>
                      <AccordionTrigger className="text-left">
                        {item.term}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.definition}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* Checklist Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  What to Check When Getting a Card
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {checklist.map((category) => (
                  <div key={category.category}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl">{category.icon}</span>
                      <h4 className="font-semibold">{category.category}</h4>
                    </div>
                    <ul className="space-y-2 pl-8">
                      {category.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Smart Card Usage Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tips.map((tip) => (
                  <div
                    key={tip.title}
                    className={`p-4 rounded-lg border ${
                      tip.type === "warning" 
                        ? "bg-destructive/5 border-destructive/20" 
                        : "bg-primary/5 border-primary/20"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {tip.type === "warning" ? (
                        <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <h4 className="font-semibold mb-1">{tip.title}</h4>
                        <p className="text-sm text-muted-foreground">{tip.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Card Types Quick Guide */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                Quick Card Type Guide
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="p-4 rounded-lg bg-muted/50 text-center">
                  <div className="text-3xl mb-2">💳</div>
                  <h4 className="font-semibold mb-1">Credit Card</h4>
                  <p className="text-xs text-muted-foreground">Borrow & pay later</p>
                  <Badge variant="secondary" className="mt-2 text-xs">Rewards & EMI</Badge>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 text-center">
                  <div className="text-3xl mb-2">🏧</div>
                  <h4 className="font-semibold mb-1">Debit Card</h4>
                  <p className="text-xs text-muted-foreground">Spend from account</p>
                  <Badge variant="secondary" className="mt-2 text-xs">No debt risk</Badge>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 text-center">
                  <div className="text-3xl mb-2">✈️</div>
                  <h4 className="font-semibold mb-1">Forex Card</h4>
                  <p className="text-xs text-muted-foreground">International use</p>
                  <Badge variant="secondary" className="mt-2 text-xs">Zero markup</Badge>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 text-center">
                  <div className="text-3xl mb-2">💼</div>
                  <h4 className="font-semibold mb-1">Business Card</h4>
                  <p className="text-xs text-muted-foreground">Corporate expenses</p>
                  <Badge variant="secondary" className="mt-2 text-xs">High limits</Badge>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 text-center">
                  <div className="text-3xl mb-2">💵</div>
                  <h4 className="font-semibold mb-1">Prepaid Card</h4>
                  <p className="text-xs text-muted-foreground">Load & spend</p>
                  <Badge variant="secondary" className="mt-2 text-xs">Budget control</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
