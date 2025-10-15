"use client";
import { Interview } from "@prisma/client";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import UserBoxes from "./components/UserBoxes/UserBoxes";
import { Message, MessageVapi, Speaker, StatusCall } from "./page.types";

import { vapi } from "@/lib/vapi.sdk";
import Messages from "./components/Messages/Messages";
import { toast } from "sonner";

export default function InterviewPage() {
  const params = useParams();
  const interviewId = params.interviewId;
  const router = useRouter();

  const [callStatus, setCallStatus] = useState<StatusCall>(StatusCall.INACTIVE);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [speaking, setSpeaking] = useState<Speaker>(null);
  const [interview, setInterview] = useState<Interview>();

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        const response = await axios.get(`/api/interview/${interviewId}`);
        setInterview(response.data);
      } catch (error) {
        console.log(error);
        router.push("/dashboard");
      }
    };
    if (interviewId) {
      fetchInterview();
    }
  }, [interviewId, router]);

  useEffect(() => {
    const onCallStart = () => setCallStatus(StatusCall.ACTIVE);

    const onCallEnded = () => setCallStatus(StatusCall.FINISHED);

    const onSpeachStart = () => {};

    const onSpeachEnd = () => {};

    const onError = (error: Error) => console.error("Error");

    const onMessage = (message: MessageVapi) => {
      if (message.type === "transcript" && message.transcriptType === "final") {
        const newMessage = {
          role: message.role,
          content: message.transcript,
        };
        setMessages((prev) => [newMessage, ...prev]);
        if (message.role === "assistant") {
          setSpeaking("ai");
        } else if (message.role === "user") {
          setSpeaking("user");
        }
      }
    };

    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnded);
    vapi.on("speech-start", onSpeachStart);
    vapi.on("speech-end", onSpeachEnd);
    vapi.on("message", onMessage);
    vapi.on("error", onError);

    return () => {
      vapi.off("call-start", onCallStart);
      vapi.off("call-end", onCallEnded);
      vapi.off("speech-start", onSpeachStart);
      vapi.off("speech-end", onSpeachEnd);
      vapi.off("message", onMessage);
      vapi.off("error",onError);
    };
  }, []);

  const toggleMicrophone = () => {
    const isMuted = vapi.isMuted();
    vapi.setMuted(!isMuted);
    setIsMuted(!isMuted);
  };

  const startCall = async () => {
    setCallStatus(StatusCall.CONNECTING);
    const assistantOverrides = {
      variableValues: {
        topic: `Rol: ${interview?.rol} Nivel: ${interview?.difficulty}`,
      },
    };

    if (vapi) {
      vapi.start("c8ee3ecc-1fb9-4888-ba1e-33b8c4596f4c", assistantOverrides);
    }
  };

  const endCall = async()=>{
    setCallStatus(StatusCall.FINISHED);

    toast("Entrevista Finalizada")
    if(vapi){
      vapi.stop();
    }
    
    try {
      await axios.post(`/api/interview/${interviewId}/complete`,{transcript: messages,});
    } catch (error) {
      console.error(error)
    }

    router.push("/dashboard")
    
  }

  return (
    <div className="max-w-6xl h-full mx-auto p-6 space-y-6 flex flex-col justify-center items-center">
      <div className="flex items-center justify-between w-full">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            Interview in progress
            <span className="mr-1.5 flex h-3 w-3 items-center">
              <span className="absolute inline-flex h-2 w-2 animate-ping
                rounded-full bg-lime-400 opacity-75"
              ></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-400"></span>
            </span>
          </h1>

          <p className="text-foreground/80 capitalize">Rol: {interview?.rol} * Level: {interview?.difficulty}</p>
        </div>
      </div>
      <UserBoxes 
      callStatus={callStatus}
      startCall={startCall}
      endCall={endCall}
      isMuted={isMuted}
      toggleMicrophone={toggleMicrophone}
      speaking={speaking} 
      />

      <Messages messages={messages}/>
    </div>
  );
}
