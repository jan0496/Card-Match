import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight, ArrowLeft, User, Briefcase, Wallet, ShoppingBag } from "lucide-react";
import { useUserStore } from "@/store/userStore";
import { spendingCategories, cardTypes } from "@/data/cards";
const employmentTypes = [
  { value: "salaried", label: "Salaried", description: "Regular employee with fixed salary" },
  { value: "professional", label: "Professional", description: "Doctor, CA, Lawyer, etc." },
  { value: "self-employed", label: "Self-Employed", description: "Business owner or freelancer" },
];

const incomeRanges = [
  { value: 300000, label: "₹3L - ₹6L" },
  { value: 600000, label: "₹6L - ₹12L" },
  { value: 1200000, label: "₹12L - ₹25L" },
  { value: 2500000, label: "₹25L - ₹50L" },
  { value: 5000000, label: "₹50L+" },
];

export default function UserDetails() {
  const navigate = useNavigate();
  const { userDetails, setUserDetails, selectedCardType, login } = useUserStore();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedType = cardTypes.find((t) => t.id === selectedCardType);

  const validateStep = () => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!userDetails.name?.trim()) {
        newErrors.name = "Name is required";
      }
    } else if (step === 2) {
      if (!userDetails.employmentType) {
        newErrors.employmentType = "Please select your employment type";
      }
    } else if (step === 3) {
      if (!userDetails.annualIncome) {
        newErrors.annualIncome = "Please select your income range";
      }
    } else if (step === 4) {
      if (userDetails.spendingCategories.length === 0) {
        newErrors.spending = "Please select at least one spending category";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (step < 4) {
        setStep(step + 1);
      } else {
        login(userDetails.name);
        navigate("/suggestions");
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate("/card-types");
    }
  };

  const toggleCategory = (categoryId: string) => {
    const current = userDetails.spendingCategories;
    if (current.includes(categoryId)) {
      setUserDetails({ spendingCategories: current.filter((c) => c !== categoryId) });
    } else {
      setUserDetails({ spendingCategories: [...current, categoryId] });
    }
  };

  const stepIcons = [User, Briefcase, Wallet, ShoppingBag];
  const StepIcon = stepIcons[step - 1];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`flex items-center ${s < 4 ? "flex-1" : ""}`}
                >
                  <div
                    className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      s <= step
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s}
                  </div>
                  {s < 4 && (
                    <div
                      className={`h-1 flex-1 mx-2 rounded ${
                        s < step ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Step {step} of 4
            </p>
          </div>

          {/* Selected Card Type Badge */}
          {selectedType && (
            <div className="flex items-center justify-center gap-2 mb-8">
              <span className="text-2xl">{selectedType.icon}</span>
              <span className="text-sm font-medium text-muted-foreground">
                Looking for: {selectedType.name}
              </span>
            </div>
          )}

          {/* Form Card */}
          <Card className="animate-slide-up">
            <CardHeader className="text-center pb-2">
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <StepIcon className="h-7 w-7 text-primary" />
              </div>
              <CardTitle className="text-2xl">
                {step === 1 && "What's your name?"}
                {step === 2 && "What's your employment type?"}
                {step === 3 && "What's your annual income?"}
                {step === 4 && "Where do you spend the most?"}
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                {step === 1 && "We'll personalize your card recommendations"}
                {step === 2 && "This helps us show cards you're eligible for"}
                {step === 3 && "Different cards have different income requirements"}
                {step === 4 && "Select all categories that apply to your spending habits"}
              </p>
            </CardHeader>

            <CardContent className="pt-6">
              {/* Step 1: Name */}
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={userDetails.name}
                      onChange={(e) => setUserDetails({ name: e.target.value })}
                      className="mt-2"
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive mt-1">{errors.name}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Step 2: Employment Type */}
              {step === 2 && (
                <div className="space-y-4">
                  <RadioGroup
                    value={userDetails.employmentType}
                    onValueChange={(value) => setUserDetails({ employmentType: value as any })}
                  >
                    {employmentTypes.map((type) => (
                      <div
                        key={type.value}
                        className={`flex items-center space-x-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                          userDetails.employmentType === type.value
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => setUserDetails({ employmentType: type.value as any })}
                      >
                        <RadioGroupItem value={type.value} id={type.value} />
                        <div className="flex-1">
                          <Label htmlFor={type.value} className="cursor-pointer font-medium">
                            {type.label}
                          </Label>
                          <p className="text-sm text-muted-foreground">{type.description}</p>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                  {errors.employmentType && (
                    <p className="text-sm text-destructive">{errors.employmentType}</p>
                  )}
                </div>
              )}

              {/* Step 3: Income */}
              {step === 3 && (
                <div className="space-y-4">
                  <RadioGroup
                    value={userDetails.annualIncome?.toString()}
                    onValueChange={(value) => setUserDetails({ annualIncome: parseInt(value) })}
                  >
                    {incomeRanges.map((range) => (
                      <div
                        key={range.value}
                        className={`flex items-center space-x-4 p-4 rounded-lg border cursor-pointer transition-colors ${
                          userDetails.annualIncome === range.value
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => setUserDetails({ annualIncome: range.value })}
                      >
                        <RadioGroupItem value={range.value.toString()} id={range.value.toString()} />
                        <Label htmlFor={range.value.toString()} className="cursor-pointer font-medium flex-1">
                          {range.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                  {errors.annualIncome && (
                    <p className="text-sm text-destructive">{errors.annualIncome}</p>
                  )}
                </div>
              )}

              {/* Step 4: Spending Categories */}
              {step === 4 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    {spendingCategories.map((cat) => (
                      <div
                        key={cat.id}
                        className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                          userDetails.spendingCategories.includes(cat.id)
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                        onClick={() => toggleCategory(cat.id)}
                      >
                        <Checkbox
                          id={cat.id}
                          checked={userDetails.spendingCategories.includes(cat.id)}
                          onCheckedChange={() => toggleCategory(cat.id)}
                        />
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{cat.icon}</span>
                          <Label htmlFor={cat.id} className="cursor-pointer text-sm">
                            {cat.label}
                          </Label>
                        </div>
                      </div>
                    ))}
                  </div>
                  {errors.spending && (
                    <p className="text-sm text-destructive">{errors.spending}</p>
                  )}
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-8 pt-6 border-t border-border">
                <Button variant="outline" onClick={handleBack}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleNext}>
                  {step === 4 ? "Find Cards" : "Next"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
