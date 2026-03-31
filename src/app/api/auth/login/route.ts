import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { DUMMY_CREDENTIALS, students } from "@/lib/data";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  if (
    email === DUMMY_CREDENTIALS.email &&
    password === DUMMY_CREDENTIALS.password
  ) {
    const student = students.find((s) => s.email === email);
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }

    const cookieStore = await cookies();
    cookieStore.set("forge-session", student.id, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
    });

    return NextResponse.json({ student: { id: student.id, name: student.name } });
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}
