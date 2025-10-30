"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ErrorPageContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  const errorMessages: { [key: string]: string } = {
    Configuration: "There is a problem with the server configuration. Please check your environment variables.",
    AccessDenied: "You do not have permission to sign in.",
    Verification: "The verification token has expired or has already been used.",
    Default: "An unknown error occurred.",
    OAuthSignin: "Error in constructing an authorization URL. Please try again.",
    OAuthCallback: "Error in handling the response from an OAuth provider. Please try again.",
    OAuthCreateAccount: "Could not create OAuth account. Please try again or use a different provider.",
    EmailCreateAccount: "Could not create email account. Please try again or use a different method.",
    Callback: "Error in the OAuth callback. Please try again.",
    OAuthAccountNotLinked: "This email is already associated with another account. Please sign in with that account.",
    SessionRequired: "Please sign in to access this page.",
  };

  const errorMessage = error ? (errorMessages[error] || errorMessages.Default) : errorMessages.Default;

  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Authentication Error
          </h1>
          <p className="text-sm text-muted-foreground">
            {errorMessage}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <a
            href="/auth/signin"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2"
          >
            Try Again
          </a>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2"
          >
            Go Home
          </a>
        </div>

        {error && (
          <div className="text-xs text-muted-foreground text-center">
            Error code: {error}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ErrorPage() {
  return (
    <Suspense fallback={<div className="container flex h-screen w-screen flex-col items-center justify-center">
      <div className="text-center">Loading...</div>
    </div>}>
      <ErrorPageContent />
    </Suspense>
  );
}