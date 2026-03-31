import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { getStudentStandards, getStandardsBySubject, standards } from "@/lib/data";
import { Nav } from "@/components/nav";

export default async function StandardsPage() {
  const student = await getSession();
  if (!student) redirect("/");

  const { covered } = getStudentStandards(student.id);
  const coveredIds = new Set(covered.map((s) => s.id));
  const bySubject = getStandardsBySubject();
  const subjects = Object.keys(bySubject);

  return (
    <>
      <Nav studentName={student.name} />
      <main className="flex-1 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">
              NJ Student Learning Standards
            </h1>
            <p className="text-slate-600 mt-1">
              Browse all standards and see which ones you&apos;ve covered through
              challenges. Standards marked green have been covered.
            </p>
          </div>

          {/* Legend */}
          <div className="flex gap-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-forge-green" />
              <span className="text-sm text-slate-600">Covered</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-slate-300" />
              <span className="text-sm text-slate-600">Not yet covered</span>
            </div>
          </div>

          {subjects.map((subject) => {
            const subjectStandards = bySubject[subject];
            const subjectCovered = subjectStandards.filter((s) =>
              coveredIds.has(s.id)
            );

            // Group by domain within subject
            const byDomain: Record<string, typeof subjectStandards> = {};
            for (const s of subjectStandards) {
              if (!byDomain[s.domain]) byDomain[s.domain] = [];
              byDomain[s.domain].push(s);
            }

            return (
              <div key={subject} className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-slate-900">
                    {subject}
                  </h2>
                  <span className="text-sm text-slate-500">
                    {subjectCovered.length} / {subjectStandards.length} covered
                  </span>
                </div>

                {Object.entries(byDomain).map(([domain, domainStandards]) => (
                  <div key={domain} className="mb-4">
                    <h3 className="text-sm font-medium text-slate-500 mb-2 px-1">
                      {domain}
                    </h3>
                    <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                      {domainStandards.map((standard) => {
                        const isCovered = coveredIds.has(standard.id);
                        return (
                          <div
                            key={standard.id}
                            className={`px-5 py-4 flex items-start gap-4 ${
                              isCovered ? "bg-green-50/50" : ""
                            }`}
                          >
                            <div className="pt-0.5">
                              {isCovered ? (
                                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-forge-green text-white text-xs">
                                  &#10003;
                                </span>
                              ) : (
                                <span className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-slate-300" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-slate-900">
                                  {standard.code}
                                </span>
                                <span className="text-xs text-slate-400">
                                  Grade {standard.gradeLevel}
                                </span>
                              </div>
                              <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                                {standard.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </main>
    </>
  );
}
