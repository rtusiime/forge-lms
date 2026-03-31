import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { students } from "@/lib/data";

export async function GET() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("forge-session")?.value;

  if (!sessionId) {
    return NextResponse.json({ student: null });
  }

  const student = students.find((s) => s.id === sessionId);
  if (!student) {
    return NextResponse.json({ student: null });
  }

  return NextResponse.json({
    student: {
      id: student.id,
      name: student.name,
      email: student.email,
      gradeLevel: student.gradeLevel,
    },
  });
}
