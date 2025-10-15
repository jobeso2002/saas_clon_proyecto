import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { CheckCircle, ClipboardCheck, Clock, TrendingUp } from "lucide-react";
import MetricCard from "./components/MetricCard/MetricCard";
import InterviewsList from "./components/InterviewsList/InterviewsList";


export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) {
    return null;
  }

  const interviews = await db.interview.findMany({
    where: {
      userId,
    },
    select: { startedAt: true, completedAt: true, transcript: true },
  });

  const total = interviews.length;

  const completedInterviews = interviews.filter((i) => i.completedAt !== null);

  const totalDurationsMs = completedInterviews.reduce((acc, i) => {
    return acc + (i.completedAt!.getTime() - i.startedAt.getTime());
  }, 0);

  const avgDuration = completedInterviews.length
    ? Math.round(totalDurationsMs / completedInterviews.length / 1000 / 60)
    : 0;

  const successRate = total > 0 ? 100 : 0;

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-3 rounded-md p-6 bg-white/10 backdrop-blur-lg text-white border border-white/20">
        <MetricCard
          icon={<CheckCircle className="text-green-400" />}
          title="completed"
          value={completedInterviews.length}
        />
        <MetricCard
          icon={<ClipboardCheck className="text-yellow-400" />}
          title="Total"
          value={total}
        />
        <MetricCard
          icon={<Clock className="text-purple-400" />}
          title="Average Time"
          value={`${avgDuration} min`}
        />
        <MetricCard
          icon={<TrendingUp className="text-blue-400" />}
          title="Success Rate"
          value={`${successRate}%`}
        />
      </div>

      <div>
        <div className="mt-4 p-4  bg-blue-600/20 border-blue-400/30 rounded-md">
          <div className="text-sm text-blue-200">
            <strong>💡 Advice: </strong> Our AI interview is here ti help you
            prepare for real job interviews. It provides you with a personalized
            and interactive experience, tailored to your needs and prederences.
          </div>
        </div>
      </div>
      <InterviewsList />
    </div>
  );
}
