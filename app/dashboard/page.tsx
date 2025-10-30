import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { UserButton } from "@/components/auth/user-button";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/auth/signin");
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {session.user?.name || session.user?.email}
          </p>
        </div>
        <UserButton />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border p-6">
          <h3 className="text-lg font-semibold mb-2">Profile</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p><strong>Name:</strong> {session.user?.name || "Not provided"}</p>
            <p><strong>Email:</strong> {session.user?.email}</p>
            <p><strong>User ID:</strong> {session.user?.id}</p>
          </div>
        </div>

        <div className="rounded-lg border p-6">
          <h3 className="text-lg font-semibold mb-2">Statistics</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Account created: Recently</p>
            <p>Last login: Just now</p>
            <p>Status: Active</p>
          </div>
        </div>

        <div className="rounded-lg border p-6">
          <h3 className="text-lg font-semibold mb-2">Quick Actions</h3>
          <div className="space-y-2">
            <button className="w-full text-left text-sm hover:underline">
              Edit Profile
            </button>
            <button className="w-full text-left text-sm hover:underline">
              Settings
            </button>
            <button className="w-full text-left text-sm hover:underline">
              Help & Support
            </button>
          </div>
        </div>

        <div className="rounded-lg border p-6">
          <h3 className="text-lg font-semibold mb-2">Security</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>2FA: Not enabled</p>
            <p>Login methods: OAuth</p>
            <p>Last password change: N/A</p>
          </div>
        </div>
      </div>
    </div>
  );
}
