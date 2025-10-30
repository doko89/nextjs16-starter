import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UserButton } from "@/components/auth/user-button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex justify-between w-full items-center">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />
          <UserButton />
        </div>
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Welcome to NextAuth.js
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            This is a Next.js 16 starter template with NextAuth.js v5 beta, Drizzle ORM, PostgreSQL, and shadcn/ui components.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <Link href="/auth/signin">
            <Button size="lg" className="md:w-[158px]">
              Sign In
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline" size="lg" className="md:w-[158px]">
              Dashboard
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
