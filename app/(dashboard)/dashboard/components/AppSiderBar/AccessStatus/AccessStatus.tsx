"use client";

import StatusFreeTria from "./StatusFreeTria/StatusFreeTria";
import { Badge } from "@/components/ui/badge";

import { useEffect, useState } from "react";

import StatusPaid from "./StatusPaid/StatusPaid";
import axios from "axios";
import { StripeDialogPayment } from "@/components/shared";

export default function AccessStatus() {
  

  const [hasPaid, setHasPaid] = useState<boolean | null>(false);
  const [hasUsedFreeTrial, setHasUsedFreeTrial] = useState<boolean | null>(null);

useEffect(()=>{
const fetchUserStatus = async ()=>{
try {
  const res = await axios.get("/api/user/status");
  setHasPaid(res.data.hasPaid);
  setHasUsedFreeTrial(res.data.hasUsedFreeTrial);
} catch (error) {
  console.log("Error fetching user status",error);
}
};
fetchUserStatus();
},[])

  if (hasPaid) {
    return <StatusPaid />;
  }

  if (!hasUsedFreeTrial && !hasPaid) {
    return <StatusFreeTria />;
  }

  
  return (
    <div className="p-2 border bg-purple-800/20 border-white rounded-md flex flex-col items-center">
      <h3 className="font-semibold text-xl mb-1">Plan no activated</h3>
      <Badge className="w-full py-1 bg-red-700">Limited access</Badge>
      <p className="text-xs mt-2 mb-3">You have used your free trial</p>
      <StripeDialogPayment/>

      
    </div>
  );
}
