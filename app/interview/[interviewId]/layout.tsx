import React from "react";

export default function InterviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="w-full h-full min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 fixed inset-0 overflow-auto"
    >
      <main className="w-full min-h-full">{children}</main>
    </div>
  );
}
