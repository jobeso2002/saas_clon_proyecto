import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Headset, Zap } from "lucide-react";
import FormCreateInterview from "./FormCreateInterview/FormCreateInterview";

export default function BtnCreateInterview() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className="bg-gradient-to-r from-purple-600 to-blue-600
    font-bold py-3 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
        >
        create new interview <Zap/> 
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex gap-2 items-center text-purple-400">
            Start Interview
            <Headset className="h-5 w-5" />
          </DialogTitle>
          <FormCreateInterview />
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
