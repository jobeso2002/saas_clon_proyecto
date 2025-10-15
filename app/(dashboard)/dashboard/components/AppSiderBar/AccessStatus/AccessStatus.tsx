"use client";

import StatusFreeTria from "./StatusFreeTria/StatusFreeTria";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import StatusPaid from "./StatusPaid/StatusPaid";

export default function AccessStatus() {
  const [open, setOpen] = useState(false);
  const hasPaid = false;
  const statusFree = false;

  if (hasPaid) {
    return <StatusPaid />;
  }

  if (statusFree) {
    return <StatusFreeTria />;
  }

  const handleOpenChange = () => {
    setOpen(!open);
  };
  return (
    <div className="p-4 border bg-purple-800/20 border-white rounded-md">
      <h3 className="font-semibold text-xl mb-1">Plan no activated</h3>
      <Badge className="w-full py-1 bg-red-700">Limited access</Badge>
      <p className="text-xs mt-2 mb-3">You have used your free trial</p>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button
            className="w-full font-semibold text-purple-700"
            variant="secondary"
          >
            Unlock for 9,99 USD
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          <DialogHeader>
            <DialogTitle className="hidden">Purchase Plan</DialogTitle>
            <div id="checkout-modal" className="min-h-[600px]" />
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
