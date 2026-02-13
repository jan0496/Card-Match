import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Bookmark, 
  BookmarkCheck, 
  GitCompare, 
  Star, 
  Check,
  CreditCard,
  Wallet,
  Gift,
  FileText,
  AlertCircle,
  ArrowRight
} from "lucide-react";
import { useUserStore } from "@/store/userStore";
import { cardsDatabase, cardTypes, CardData } from "@/data/cards";
export default function Suggestions() {
  const navigate = useNavigate();
  const { userDetails, selectedCardType, toggleBookmark, isBookmarked, addToCompare, compareCards } = useUserStore();

  // Filter cards based on user criteria
  const filteredCards = cardsDatabase.filter((card) => {
    // Filter by card type
    if (selectedCardType && card.type !== selectedCardType) return false;

    // Filter by income eligibility
    if (card.incomeRequired > userDetails.annualIncome) return false;

    return true;
  });

  // Sort by relevance (matching spending categories)
  const sortedCards = [...filteredCards].sort((a, b) => {
    const aMatches = a.spendingCategories.filter((c) => 
      userDetails.spendingCategories.some((uc) => c.toLowerCase().includes(uc))
    ).length;
    const bMatches = b.spendingCategories.filter((c) => 
      userDetails.spendingCategories.some((uc) => c.toLowerCase().includes(uc))
    ).length;
    return bMatches - aMatches;
  });

  const selectedType = cardTypes.find((t) => t.id === selectedCardType);

  const formatCurrency = (amount: number) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(0)}L`;
    }
    return `₹${amount.toLocaleString()}`;
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {selectedType && <span className="text-2xl">{selectedType.icon}</span>}
              <h1 className="text-2xl md:text-3xl font-bold">
                {selectedType ? `${selectedType.name} Recommendations` : "Card Recommendations"}
              </h1>
            </div>
            <p className="text-muted-foreground">
              Found {sortedCards.length} cards matching your profile
            </p>
          </div>

          {/* Compare Button */}
          <div className="flex items-center gap-3">
            {compareCards.length > 0 && (
              <Badge variant="secondary" className="py-1.5">
                {compareCards.length}/2 selected
              </Badge>
            )}
            <Button
              onClick={() => navigate("/compare")}
              disabled={compareCards.length < 2}
              className="gap-2"
            >
              <GitCompare className="h-4 w-4" />
              Compare Cards
            </Button>
          </div>
        </div>

        {/* No Results */}
        {sortedCards.length === 0 && (
          <Card className="p-12 text-center">
            <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No matching cards found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your income or spending preferences to see more options.
            </p>
            <Link to="/user-details">
              <Button>Update Preferences</Button>
            </Link>
          </Card>
        )}

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedCards.map((card) => (
            <CardItem
              key={card.id}
              card={card}
              isBookmarked={isBookmarked(card.id)}
              isComparing={compareCards.includes(card.id)}
              onBookmark={() => toggleBookmark({ id: card.id, name: card.name, bank: card.bank })}
              onCompare={() => addToCompare(card.id)}
              formatCurrency={formatCurrency}
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}

interface CardItemProps {
  card: CardData;
  isBookmarked: boolean;
  isComparing: boolean;
  onBookmark: () => void;
  onCompare: () => void;
  formatCurrency: (amount: number) => string;
}

function CardItem({ card, isBookmarked, isComparing, onBookmark, onCompare, formatCurrency }: CardItemProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  const networkColors: Record<string, string> = {
    visa: "bg-blue-600",
    mastercard: "bg-orange-500",
    rupay: "bg-green-600",
    amex: "bg-blue-800",
  };

  return (
    <Card className={`group transition-all duration-300 ${isComparing ? "ring-2 ring-primary" : "hover:border-primary/50"}`}>
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge className={`text-xs text-primary-foreground ${networkColors[card.cardNetwork]}`}>
                {card.cardNetwork.toUpperCase()}
              </Badge>
            </div>
            <h3 className="font-semibold text-lg">{card.name}</h3>
            <p className="text-sm text-muted-foreground">{card.bank}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onBookmark}
            className={isBookmarked ? "text-primary" : ""}
          >
            {isBookmarked ? <BookmarkCheck className="h-5 w-5" /> : <Bookmark className="h-5 w-5" />}
          </Button>
        </div>

        {/* Key Info */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground">Income Required</p>
            <p className="font-semibold">{formatCurrency(card.incomeRequired)}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground">Annual Fee</p>
            <p className="font-semibold">{card.annualFee === 0 ? "Free" : `₹${card.annualFee}`}</p>
          </div>
        </div>

        {/* Spending Categories */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-2">Best For</p>
          <div className="flex flex-wrap gap-1.5">
            {card.spendingCategories.slice(0, 4).map((cat) => (
              <Badge key={cat} variant="secondary" className="text-xs">
                {cat}
              </Badge>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-2">Key Features</p>
          <ul className="space-y-1">
            {card.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm">
                <Check className="h-3 w-3 text-primary flex-shrink-0" />
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="font-semibold">{card.reviews.rating}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            ({card.reviews.count.toLocaleString()} reviews)
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex-1">
                Read More
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh]">
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <Badge className={`${networkColors[card.cardNetwork]} text-primary-foreground`}>
                    {card.cardNetwork.toUpperCase()}
                  </Badge>
                  <div>
                    <DialogTitle className="text-xl">{card.name}</DialogTitle>
                    <p className="text-sm text-muted-foreground">{card.bank}</p>
                  </div>
                </div>
              </DialogHeader>
              <ScrollArea className="max-h-[calc(90vh-120px)]">
                <CardDetails card={card} />
              </ScrollArea>
            </DialogContent>
          </Dialog>

          <Button
            variant={isComparing ? "default" : "secondary"}
            className="flex-1"
            onClick={onCompare}
          >
            {isComparing ? "Selected" : "Compare"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function CardDetails({ card }: { card: CardData }) {
  return (
    <Tabs defaultValue="rewards" className="mt-4">
      <TabsList className="grid grid-cols-4 w-full">
        <TabsTrigger value="rewards" className="text-xs">
          <Gift className="h-4 w-4 mr-1" /> Rewards
        </TabsTrigger>
        <TabsTrigger value="fees" className="text-xs">
          <Wallet className="h-4 w-4 mr-1" /> Fees
        </TabsTrigger>
        <TabsTrigger value="eligibility" className="text-xs">
          <FileText className="h-4 w-4 mr-1" /> Eligibility
        </TabsTrigger>
        <TabsTrigger value="reviews" className="text-xs">
          <Star className="h-4 w-4 mr-1" /> Reviews
        </TabsTrigger>
      </TabsList>

      <TabsContent value="rewards" className="mt-4 space-y-4">
        <div>
          <h4 className="font-semibold mb-2">Reward Rate</h4>
          <p className="text-sm bg-primary/10 p-3 rounded-lg">{card.rewardPoints.rate}</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">How It Works</h4>
          <p className="text-sm text-muted-foreground">{card.rewardPoints.description}</p>
        </div>
        {card.rewardPoints.redeemOptions.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2">Redeem Options</h4>
            <div className="flex flex-wrap gap-2">
              {card.rewardPoints.redeemOptions.map((opt) => (
                <Badge key={opt} variant="secondary">{opt}</Badge>
              ))}
            </div>
          </div>
        )}
        <div>
          <h4 className="font-semibold mb-2">Key Benefits</h4>
          <ul className="space-y-2">
            {card.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2 text-sm">
                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </TabsContent>

      <TabsContent value="fees" className="mt-4 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/50">
            <p className="text-sm text-muted-foreground">Joining Fee</p>
            <p className="text-xl font-bold">{card.joiningFee === 0 ? "Free" : `₹${card.joiningFee}`}</p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50">
            <p className="text-sm text-muted-foreground">Annual Fee</p>
            <p className="text-xl font-bold">{card.annualFee === 0 ? "Free" : `₹${card.annualFee}`}</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Other Charges</h4>
          <div className="space-y-2 text-sm">
            {card.interestRate && (
              <div className="flex justify-between p-2 rounded bg-muted/30">
                <span className="text-muted-foreground">Interest Rate</span>
                <span className="font-medium">{card.interestRate}% p.m.</span>
              </div>
            )}
            {card.forexMarkup !== undefined && (
              <div className="flex justify-between p-2 rounded bg-muted/30">
                <span className="text-muted-foreground">Forex Markup</span>
                <span className="font-medium">{card.forexMarkup}%</span>
              </div>
            )}
            <div className="flex justify-between p-2 rounded bg-muted/30">
              <span className="text-muted-foreground">ATM Charges</span>
              <span className="font-medium">{card.atmCharges}</span>
            </div>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="eligibility" className="mt-4 space-y-4">
        <div>
          <h4 className="font-semibold mb-2">Eligibility Criteria</h4>
          <ul className="space-y-2">
            {card.eligibility.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Documents Required</h4>
          <ul className="space-y-2">
            {card.documentsRequired.map((doc) => (
              <li key={doc} className="flex items-center gap-2 text-sm">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>
      </TabsContent>

      <TabsContent value="reviews" className="mt-4 space-y-4">
        <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
          <div className="text-center">
            <div className="text-4xl font-bold">{card.reviews.rating}</div>
            <div className="flex justify-center mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= Math.floor(card.reviews.rating)
                      ? "fill-primary text-primary"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {card.reviews.count.toLocaleString()} reviews
            </p>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold mb-2">What users love</h4>
            <div className="flex flex-wrap gap-2">
              {card.reviews.highlights.map((highlight) => (
                <Badge key={highlight} variant="secondary">{highlight}</Badge>
              ))}
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
