"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from "framer-motion";
import {
  Receipt,
  Shield,
  Upload,
  Scan,
  Bot,
  Smartphone,
  Mail,
  Cloud,
  Users,
  Calendar,
  FileText,
  HeadphonesIcon,
  Sparkles,
  Rocket,
  Zap,
} from "lucide-react";
import { useState } from "react";

interface PlanFeature {
  text: string;
  icon: React.ReactNode;
}

interface Plan {
  name: string;
  monthlyPrice: string;
  yearlyPrice: string;
  badge?: string;
  features: PlanFeature[];
  bestFor: string;
  buttonText: string;
  highlight?: boolean;
  isCurrentPlan?: boolean;
  icon: React.ReactNode;
}

const plans: Plan[] = [
  {
    name: "Free Plan",
    monthlyPrice: "₹0",
    yearlyPrice: "₹0",
    icon: <Zap className="h-5 w-5 text-blue-500" />,
    features: [
      { text: "Upload 20 receipts/month", icon: <Receipt className="h-4 w-4" /> },
      { text: "Track 4 warranties", icon: <Shield className="h-4 w-4" /> },
      { text: "Manual upload only", icon: <Upload className="h-4 w-4" /> },
      { text: "Basic OCR", icon: <Scan className="h-4 w-4" /> },
      { text: "Limited AI-assisted claims", icon: <Bot className="h-4 w-4" /> },
      { text: "Web + Mobile access (limited)", icon: <Smartphone className="h-4 w-4" /> },
    ],
    bestFor: "Casual personal use",
    buttonText: "Current Plan",
    isCurrentPlan: true,
  },
  {
    name: "Pro Plan",
    monthlyPrice: "₹1,800",
    yearlyPrice: "₹17,280",
    icon: <Rocket className="h-5 w-5 text-[#FF3B30]" />,
    badge: "BEST VALUE",
    highlight: true,
    features: [
      { text: "Upload 50 receipts/month", icon: <Receipt className="h-4 w-4" /> },
      { text: "Track 20 warranties", icon: <Shield className="h-4 w-4" /> },
      { text: "Gmail/Outlook auto-upload", icon: <Mail className="h-4 w-4" /> },
      { text: "Full AI-assisted claims", icon: <Bot className="h-4 w-4" /> },
      { text: "Cloud backup (Drive/Dropbox)", icon: <Cloud className="h-4 w-4" /> },
      { text: "Mobile app full access", icon: <Smartphone className="h-4 w-4" /> },
      { text: "Multi-device support (2 devices)", icon: <Users className="h-4 w-4" /> },
    ],
    bestFor: "Active users or families managing warranties regularly",
    buttonText: "Upgrade to Pro",
    isCurrentPlan: false,
  },
  {
    name: "Premium Plan",
    monthlyPrice: "₹4,800",
    yearlyPrice: "₹46,080",
    icon: <Sparkles className="h-5 w-5 text-purple-500" />,
    features: [
      { text: "Upload 100 receipts/month", icon: <Receipt className="h-4 w-4" /> },
      { text: "Track 100 warranties", icon: <Shield className="h-4 w-4" /> },
      { text: "Advanced OCR (mobile capture)", icon: <Scan className="h-4 w-4" /> },
      { text: "Auto-sync from retail partners", icon: <Cloud className="h-4 w-4" /> },
      { text: "Warranty invoice + PDF extraction", icon: <FileText className="h-4 w-4" /> },
      { text: "Calendar alerts + spending insights", icon: <Calendar className="h-4 w-4" /> },
      { text: "Multi-user support (up to 5)", icon: <Users className="h-4 w-4" /> },
      { text: "Full AI + Priority email support", icon: <HeadphonesIcon className="h-4 w-4" /> },
      { text: "Web + Mobile full access", icon: <Smartphone className="h-4 w-4" /> },
    ],
    bestFor: "Power users, small teams, or businesses",
    buttonText: "Upgrade to Premium",
    isCurrentPlan: false,
  },
];

export const PlanComparison = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="w-full space-y-8">
      {/* Billing Toggle */}
      <div className="flex justify-center">
        <div className="relative flex h-[50px] w-[300px] items-center rounded-full bg-gray-100/80 p-1">
          <div
            className={`absolute h-[42px] rounded-full bg-white shadow-lg transition-all duration-200 ${
              billingCycle === "monthly" ? "left-1 w-[145px]" : "left-[152px] w-[145px]"
            }`}
          />
          <button
            onClick={() => setBillingCycle("monthly")}
            className={`relative z-10 flex h-[42px] w-[145px] items-center justify-center rounded-full text-[15px] font-medium transition-colors ${
              billingCycle === "monthly" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle("yearly")}
            className={`relative z-10 flex h-[42px] w-[145px] items-center justify-center rounded-full text-[15px] font-medium transition-colors ${
              billingCycle === "yearly" ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Yearly
            {billingCycle === "yearly" && (
              <Badge variant="secondary" className="ml-2 bg-[#FF3B30]/10 text-[#FF3B30]">
                -10%
              </Badge>
            )}
          </button>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`relative overflow-hidden transition-all duration-200 hover:shadow-xl ${
              plan.highlight
                ? "border-2 border-[#FF3B30] bg-gradient-to-b from-white to-gray-50/50 shadow-lg"
                : "border border-gray-200 bg-white"
            }`}
          >
            <div className="absolute left-0 right-5 top-0  flex justify-between px-4 pt-3">
              {plan.isCurrentPlan && (
                <Badge
                  className="bg-green-600 text-white"
                  variant="secondary"
                >
                  Current Plan
                </Badge>
              )}
              {plan.badge && (
                <Badge
                  className={`bg-[#FF3B30]  text-white ${plan.isCurrentPlan ? 'ml-auto' : ''}`}
                  variant="secondary"
                >
                  {plan.badge}
                </Badge>
              )}
            </div>
            <CardHeader className="space-y-2 text-center pt-12">
              <div className="flex items-center justify-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center">
                  {plan.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={billingCycle}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-3xl font-bold text-gray-900"
                >
                  {billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice}
                  <span className="text-base font-normal text-gray-700">
                    /{billingCycle === "monthly" ? "month" : "year"}
                  </span>
                  {billingCycle === "yearly" && plan.monthlyPrice !== "₹0" && (
                    <div className="mt-1 text-sm font-normal text-[#fc3f35]">
                      Save 10% with yearly billing
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow space-y-6">
              <Separator className="bg-gray-100" />
              <ul className="space-y-4 flex-grow">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white border border-gray-200">
                      <div className="text-gray-900">
                        {feature.icon}
                      </div>
                    </div>
                    <span className="text-sm text-gray-600">{feature.text}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Best for:</span> {plan.bestFor}
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                className={`w-full ${
                  plan.isCurrentPlan
                    ? "bg-[#FF3B30] hover:bg-[#FF3B30]/80"
                    : plan.highlight
                    ? "bg-[#FF3B30] hover:bg-[#FF3B30]/80"
                    : "bg-[#FF3B30] hover:bg-bg-[#FF3B30]/80"
                }`}
              >
                {plan.buttonText}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}; 