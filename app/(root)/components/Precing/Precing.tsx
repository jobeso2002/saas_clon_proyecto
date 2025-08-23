import React from "react";
import { PricingPlan } from "./Precing.data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, Sparkle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Precing() {
  return (
    <section
      className="py-24 bg-gradient-to-br from-purple-700/10 to-purple-900"
      id="pricing"
    >
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold ">
            Choose your plan
          </h2>
          <p className="text-xl text-slate-200 max-w-2xl mx-auto">
            Star Free, Choose the plan that best fits your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {PricingPlan.map((plan, index) => (
            <Card
              key={index}
              className={`relative group hover:shadow-xl transition-all duration-300 border-0 px-2 py-6${
                plan.popular
                  ? "rounded-md border bg-purple-900/70 border-purple-400/30 text-purple-200"
                  : "rounded-md border bg-purple-600/20 border-purple-400/30 text-purple-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span
                    className="bg-white text-purple-800 text-sm font-medium px-4 py-2 
                  rounded-full flex items-center gap-2"
                  >
                    <Sparkle className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-4 ">
                <CardTitle className="text-2xl font-bold">
                  {plan.name}
                </CardTitle>
                <div className="mt-4">
                  <span className="text-5xl font-bold">${plan.price}</span>
                </div>
                <p className="text-slate-200 mt-2 text-sm">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul>
                  {plan.feactures.map((feature, feactureIndex) => (
                    <li key={feactureIndex} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full font-semibold
                  ${
                    plan.popular
                      ? "bg-indigo-500 hover:bg-indigo-600 text-white shadow-md"
                      : "bg-purple-600/30 hover:bg-purple-700/50 text-white border border-purple-400/20"
                  }`}
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
