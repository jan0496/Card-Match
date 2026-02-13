import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Briefcase,
  Wallet,
  ShoppingBag,
  ArrowRight,
  Edit,
} from "lucide-react";
import { useUserStore } from "@/store/userStore";
import { spendingCategories } from "../data/cards";

export default function Profile() {
  const { isLoggedIn, userName, userDetails } = useUserStore();

  if (!isLoggedIn) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <Card className="max-w-lg mx-auto p-12 text-center">
            <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-4">Sign In Required</h2>
            <p className="text-muted-foreground mb-6">
              Please sign in to view your profile.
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

  const formatCurrency = (amount: number) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(0)}L`;
    }
    return `₹${amount.toLocaleString()}`;
  };

  const employmentLabels: Record<string, string> = {
    salaried: "Salaried Employee",
    professional: "Professional",
    "self-employed": "Self-Employed",
  };

  const userSpendingCategories = spendingCategories.filter((cat) =>
    userDetails.spendingCategories.includes(cat.id)
  );

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                Your Profile
              </h1>
              <p className="text-muted-foreground">
                Manage your personal information
              </p>
            </div>
            <Link to="/user-details">
              <Button variant="outline" className="gap-2">
                <Edit className="h-4 w-4" />
                Edit
              </Button>
            </Link>
          </div>

          {/* Profile Card */}
          <Card className="mb-6">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">
                    {userName?.charAt(0).toUpperCase() || "U"}
                  </span>
                </div>
                <div>
                  <CardTitle className="text-xl">
                    {userDetails.name || userName}
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Card Match Member
                  </p>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Details Grid */}
          <div className="grid gap-6">
            {/* Employment */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Briefcase className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Employment Type
                    </p>
                    <p className="font-semibold">
                      {userDetails.employmentType
                        ? employmentLabels[userDetails.employmentType]
                        : "Not specified"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Income */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Wallet className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Annual Income
                    </p>
                    <p className="font-semibold">
                      {userDetails.annualIncome
                        ? formatCurrency(userDetails.annualIncome)
                        : "Not specified"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Spending Categories */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                  <p className="text-sm text-muted-foreground">
                    Spending Categories
                  </p>
                </div>

                {userSpendingCategories.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {userSpendingCategories.map((cat) => (
                      <Badge key={cat.id} variant="secondary">
                        <span className="mr-1">{cat.icon}</span>
                        {cat.label}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">
                    Not specified
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="mt-8 flex gap-4">
            <Link to="/suggestions" className="flex-1">
              <Button className="w-full">
                View Card Suggestions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/bookmarks">
              <Button variant="outline">Bookmarks</Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
