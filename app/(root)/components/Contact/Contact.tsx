import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkle, Sparkles } from "lucide-react";
import React from "react";
import { ContactData } from "./Contact.data";

export default function Contact() {
  return (
    <section
      className="py-24 bg-gradient-to-br from-purple-800/5 to-purple-600/5"
      id="contact"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Ready To Ace <br /> Your Next Interview?
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Join thouse who are already using it and start practicing now
              developer interview questions who ve transformation. Start your
              free trial today!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="group" variant="secondary">
              <Sparkles className="group-hover:rotate-12 transition-transform" />
              Start Free Trial
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid md:grid-cols-3 mt-16 pt-16 gap-8 border-t border-bordert/50">
            {ContactData.map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">
                  {item.data}
                </div>
                <div className="text-slate-200">{item.profesion}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
