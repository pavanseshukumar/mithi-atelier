import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { brand } from "@/content/site";
import { currentOwner, ownerLoginConfigured } from "@/lib/server/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function OwnerLoginPage() {
  if (await currentOwner()) redirect("/owner");
  return (
    <div className="flex min-h-[100svh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-[400px]">
        <p className="label text-taupe">{brand.name}</p>
        <h1 className="serif mt-4 text-[2.6rem] leading-none">Owner sign in</h1>
        {ownerLoginConfigured() ? (
          <LoginForm />
        ) : (
          <p className="mt-8 border-l-2 border-[#8a3324] px-4 py-3 text-small">
            Sign-in has not been set up on this server yet. Set OWNER_EMAIL and OWNER_PASSWORD_HASH as described in OWNER-SETUP.md, then redeploy.
          </p>
        )}
      </div>
    </div>
  );
}
