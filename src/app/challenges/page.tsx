import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { challenges, standards, getStudentChallenges } from "@/lib/data";
import { Nav } from "@/components/nav";

export default async function ChallengesPage() {
  const student = await getSession();
  if (!student) redirect("/");

  const { completed } = getStudentChallenges(student.id);
  const completedIds = new Set(completed.map((c) => c.id));
  const standardsMap = new Map(standards.map((s) => [s.id, s]));

  return (
    <>
      <Nav studentName={student.name} />
      <main className="flex-1 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">
              Forge Challenges
            </h1>
            <p className="text-slate-600 mt-1">
              Challenges are the primary unit of learning at Forge. Each one is
              a multidisciplinary, build-and-do experience aligned to NJ
              Learning Standards.
            </p>
          </div>

          <div className="space-y-6">
            {challenges.map((challenge) => {
              const isCompleted = completedIds.has(challenge.id);
              const challengeStandards = challenge.standardIds
                .map((sid) => standardsMap.get(sid))
                .filter(Boolean);

              // Group challenge standards by subject
              const bySubject: Record<string, typeof challengeStandards> = {};
              for (const s of challengeStandards) {
                if (!s) continue;
                if (!bySubject[s.subject]) bySubject[s.subject] = [];
                bySubject[s.subject].push(s);
              }

              return (
                <div
                  key={challenge.id}
                  id={challenge.id}
                  className={`bg-white rounded-xl border p-6 ${
                    isCompleted
                      ? "border-green-200 bg-green-50/30"
                      : "border-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        {challenge.title}
                      </h2>
                      <p className="text-sm text-slate-500">
                        Grades {challenge.gradeLevel}
                      </p>
                    </div>
                    {isCompleted && (
                      <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium">
                        Completed
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-700 mb-4">
                    {challenge.description}
                  </p>

                  {/* Challenge Arc */}
                  <div className="mb-4">
                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                      Challenge Arc
                    </h3>
                    <div className="grid md:grid-cols-3 gap-3">
                      <div className="bg-amber-50 rounded-lg p-3 border border-amber-100">
                        <p className="text-xs font-semibold text-amber-700 mb-1">
                          Stage 1: Introduction
                        </p>
                        <p className="text-xs text-slate-600 italic mb-1">
                          &ldquo;{challenge.stages.hook}&rdquo;
                        </p>
                        <p className="text-xs text-slate-500">
                          {challenge.stages.teach}
                        </p>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                        <p className="text-xs font-semibold text-blue-700 mb-1">
                          Stage 2: Exploration
                        </p>
                        <p className="text-xs text-slate-600">
                          {challenge.stages.explore}
                        </p>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3 border border-green-100">
                        <p className="text-xs font-semibold text-green-700 mb-1">
                          Stage 3: Presentation
                        </p>
                        <p className="text-xs text-slate-600">
                          {challenge.stages.present}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Standards Covered */}
                  <div>
                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                      Standards Addressed ({challenge.standardIds.length})
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {challengeStandards.map(
                        (s) =>
                          s && (
                            <span
                              key={s.id}
                              className="inline-flex items-center text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-md"
                              title={s.description}
                            >
                              {s.code}
                            </span>
                          )
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}
