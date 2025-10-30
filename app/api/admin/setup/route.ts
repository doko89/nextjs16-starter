import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
  try {
    // Check if admin user already exists
    const existingAdmin = await db
      .select()
      .from(users)
      .where(eq(users.email, "admin@example.com"))
      .limit(1);

    if (existingAdmin.length > 0) {
      return NextResponse.json(
        { error: "Admin user already exists" },
        { status: 400 }
      );
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash("admin123", 12);

    const adminUser = await db.insert(users).values({
      name: "Admin User",
      email: "admin@example.com",
      password: hashedPassword,
      role: "admin",
      emailVerified: true,
    }).returning();

    return NextResponse.json(
      {
        message: "Admin user created successfully",
        admin: {
          id: adminUser[0].id,
          name: adminUser[0].name,
          email: adminUser[0].email,
          role: adminUser[0].role,
        },
        credentials: {
          email: "admin@example.com",
          password: "admin123",
        }
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Error creating admin user:", error);
    return NextResponse.json(
      { error: "Failed to create admin user" },
      { status: 500 }
    );
  }
}