import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import {
  getStudentStandards,
  getStudentChallenges,
  challenges,
} from "@/lib/data";
import { Nav } from "@/components/nav";
import Link from "next/link";

export default async function DashboardPage() {
  const student = await getSession();
  if (!student) redirect("/");

  const standardsData = getStudentStandards(student.id);
  const challengeData = getStudentChallenges(student.id);

  // Group covered standards by subject
  const coveredBySubject: Record<string, number> = {};
  const totalBySubject: Record<string, number> = {};
  for (const s of [...standardsData.covered, ...standardsData.uncovered]) {
    totalBySubject[s.subject] = (totalBySubject[s.subject] || 0) + 1;
  }
  for (const s of standardsData.covered) {
    coveredBySubject[s.subject] = (coveredBySubject[s.subject] || 0) + 1;
  }

  const subjects = Object.keys(totalBySubject);

  return (
    <>
      <Nav studentName={student.name} />
      <main className="flex-1 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back, {student.name.split(" ")[0]}
            </h1>
            <p className="text-slate-600 mt-1">
              Grade {student.gradeLevel} &middot; Here&apos;s your learning
              progress
            </p>
          </div>

          {/* Overall Progress */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">
                Standards Coverage
              </h2>
              <Link
                href="/standards"
                className="text-sm text-forge-orange hover:text-orange-600 font-medium"
              >
                View all standards
              </Link>
            </div>
            <div className="flex items-center gap-6">
              <div className="relative w-24 h-24">
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#f1f5f9"
                    strokeWidth="10"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#e97316"
                    strokeWidth="10"
                    strokeDasharray={`${standardsData.percentage * 2.51} 251`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold text-slate-900">
                    {standardsData.percentage}%
                  </span>
                </div>
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">
                  {standardsData.coveredCount}
                  <span className="text-lg text-slate-400 font-normal">
                    {" "}
                    / {standardsData.total}
                  </span>
                </p>
                <p className="text-sm text-slate-600">
                  NJ Learning Standards covered through completed challenges
                </p>
              </div>
            </div>
          </div>

          {/* Subject Breakdown */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {subjects.map((subject) => {
              const covered = coveredBySubject[subject] || 0;
              const total = totalBySubject[subject];
              const pct = Math.round((covered / total) * 100);
              return (
                <div
                  key={subject}
                  className="bg-white rounded-xl border border-slate-200 p-4"
                >
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                    {subject}
                  </p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {covered}
                    <span className="text-sm text-slate-400 font-normal">
                      /{total}
                    </span>
                  </p>
                  <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-forge-orange rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Completed Challenges */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Completed Challenges
              </h2>
              {challengeData.completed.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No challenges completed yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {challengeData.completed.map((c) => (
                    <Link
                      key={c.id}
                      href={`/challenges#${c.id}`}
                      className="block p-3 rounded-lg bg-green-50 border border-green-200 hover:border-green-300 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {c.title}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">
                            Grades {c.gradeLevel} &middot;{" "}
                            {c.standardIds.length} standards
                          </p>
                        </div>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                          Done
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                Upcoming Challenges
              </h2>
              <div className="space-y-3">
                {challengeData.available.map((c) => (
                  <Link
                    key={c.id}
                    href={`/challenges#${c.id}`}
                    className="block p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors"
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      {c.title}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Grades {c.gradeLevel} &middot; {c.standardIds.length}{" "}
                      standards
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
