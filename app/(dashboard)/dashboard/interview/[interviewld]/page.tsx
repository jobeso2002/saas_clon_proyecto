"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Calendar, Drama, Gauge, LoaderCircle, Webhook } from "lucide-react";
import axios from "axios";
import { Interview } from "@prisma/client";
import { TranscriptMessage } from "./page.types";
import InfoCard from "./components/InfoCard/InfoCard";
import { TranscriptBox } from "./components";

export default function InterviewIdPage() {
  const params = useParams();
  const interviewId = params?.interviewId;
  const router = useRouter();

  const [interview, setInterview] = useState<Interview>();

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        const response = await axios.get(`/api/interview/${interviewId}`);
        setInterview(response.data);
      } catch (error) {
        console.error("Error fetching interview:", error);
        router.push("/dashboard");
      }
    };
    if (interviewId) {
      fetchInterview();
    }
  }, [interviewId, router]);


  if (!interview) {
    return (
      <p className="h-screen flex items-center justify-center">
        <LoaderCircle className="animate-spin h-10 w-10" />
      </p>
    );
  }

  const transcripFinal = Array.isArray(interview?.transcript)
    ? (interview.transcript as TranscriptMessage[])
    : [];

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-semibold text-primary">interview resumen</h2>
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-6 
        mt-3 rounded-md p-6 bg-white/10 backdrop-blur-lg 
        text-white border border-white/20"
      >
        <InfoCard icon={Webhook} name={interview.name} label="Name" />
        <InfoCard icon={Calendar} name={new Date(interview.startedAt).toDateString()} label="Date" />
        <InfoCard icon={Gauge} name={interview.difficulty} label="Difficulty" />
        <InfoCard icon={Drama} name={interview.rol} label="Role" />
      </div>
      <TranscriptBox transcript={transcripFinal} />
    </div>
  );
}
