"use client";
import BtnCreateInterview from "@/components/shared/BtnCreateInterview/BtnCreateInterview";
import { Interview } from "@prisma/client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import InterviewsImage from "./InterviewsImage/InterviewsImage";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { StripeDialogPayment } from "@/components/shared";

export default function InterviewsList() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hasUsedFreeTrial, setHasUsedFreeTrial] = useState<boolean | null>(
    null
  );
  const [hasPaid, setHasPaid] = useState<boolean | null>(null);

  useEffect(() => {
    const fetchUserStatus = async () => {
      try {
        const res = await axios.get("/api/user/status");
        setHasPaid(res.data.hasPaid);
        setHasUsedFreeTrial(res.data.hasUsedFreeTrial);
      } catch (error) {
        console.log("Error", error);
      }
    };
    fetchUserStatus();
  }, []);

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const res = await axios.get("/api/interviews");
        setInterviews(res.data);
      } catch {
        setError("Error fetching interviews");
      } finally {
        setLoading(false);
      }
    };
    fetchInterviews();
  }, []);

  const leveBadgeClasses: Record<string, string> = {
    junior: "bg-green-600/20 border-green-400/30 text-green-300",
    mid: "bg-yellow-600/20 border-yellow-400/30 text-yellow-300",
    senior: "bg-red-600/20 border-red-400/30 text-red-300",
  };

  return (
    <div>
      <div
        className="mt-5 p-4 md:px-10 border border-white/10 rounded-md
      bg-white/10 backdrop-blur-lg"
      >
        <div className="flex justify-between items-center">
          <h2>Last Interviews</h2>

          {(hasPaid || !hasUsedFreeTrial) && <BtnCreateInterview />}
          {!hasPaid && hasUsedFreeTrial && <StripeDialogPayment />}
        </div>

        <div className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_60%_1fr_1fr_1fr] text-sm font-medium text-slate-200 mb-4">
            <p className="text-left"> Date</p>
            <p>Lessons</p>
            <p className="text-left">Level</p>
            <p className="text-left">Type</p>
            <p className="text-center">Actions</p>
          </div>

          {loading && <p>Loading Entrevistas...</p>}
          {error && <p className="text-red-500"> {error}</p>}
          {!loading && interviews.length === 0 && (
            <p>No Entrevistas Cargadas</p>
          )}

          {interviews.slice(0, 5).map((interview) => (
            <div
              key={interview.id}
              className="grid grid-cols-1 gap-5
            md:gap-0 md:grid-cols-[1fr_60%_1fr_1fr_1fr] items-center justify-between border-b pb-4 last:border-b-0 my-4"
            >
              <span className="text-left text-sm text-white-70">
                {new Date(interview.startedAt).toLocaleDateString()}
              </span>

              <div className="flex gap-4 items-center">
                <InterviewsImage interview={interview} />

                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl font-semibold">{interview.name}</h3>
                </div>
              </div>

              <span
                className={cn(
                  "text-xs px-2 py-1 rounded-full border w-fit",
                  leveBadgeClasses[interview.difficulty]
                )}
              >
                {interview.difficulty}
              </span>

              <span className="bg-blue-600/20 border-blue-400/30 text-sm text-blue-200 py-1 px-3 rounded-full w-fit">
                {interview.rol}
              </span>

              <Button variant="ghost" asChild>
                <Link href={`/dashboard/interview/${interview.id}`}>
                  Details
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
