import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bookmark, Trash2, ArrowRight } from "lucide-react";
import { useUserStore } from "@/store/userStore";
import { cardsDatabase } from "../data/cards";
export default function Bookmarks() {
  const { bookmarkedCards, toggleBookmark, isLoggedIn } = useUserStore();

  const bookmarkedCardDetails = cardsDatabase.filter((card) =>
    bookmarkedCards.some((bc) => bc.id === card.id)
  );

  if (!isLoggedIn) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <Card className="max-w-lg mx-auto p-12 text-center">
            <Bookmark className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-4">Sign In Required</h2>
            <p className="text-muted-foreground mb-6">
              Please sign in to view your bookmarked cards.
            </p>
            <Link to="/login">
              <Button>
                Sign In <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Bookmarked Cards</h1>
          <p className="text-muted-foreground">
            {bookmarkedCards.length} card{bookmarkedCards.length !== 1 ? "s" : ""} saved
          </p>
        </div>

        {bookmarkedCards.length === 0 ? (
          <Card className="p-12 text-center">
            <Bookmark className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Bookmarked Cards</h3>
            <p className="text-muted-foreground mb-6">
              Save cards you're interested in by clicking the bookmark icon on any card.
            </p>
            <Link to="/card-types">
              <Button>
                Browse Cards <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarkedCardDetails.map((card) => (
              <Card key={card.id} className="group">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <Badge variant="secondary" className="mb-2">
                        {card.cardNetwork.toUpperCase()}
                      </Badge>
                      <CardTitle className="text-lg">{card.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{card.bank}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleBookmark({ id: card.id, name: card.name, bank: card.bank })}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-2 rounded bg-muted/50 text-center">
                      <p className="text-xs text-muted-foreground">Annual Fee</p>
                      <p className="font-semibold text-sm">
                        {card.annualFee === 0 ? "Free" : `₹${card.annualFee}`}
                      </p>
                    </div>
                    <div className="p-2 rounded bg-muted/50 text-center">
                      <p className="text-xs text-muted-foreground">Rating</p>
                      <p className="font-semibold text-sm">{card.reviews.rating} ★</p>
                    </div>
                  </div>
                  <Link to="/suggestions">
                    <Button variant="outline" size="sm" className="w-full">
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
