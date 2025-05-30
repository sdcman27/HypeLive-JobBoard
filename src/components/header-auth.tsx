import { signOutAction } from "@/app/actions";
// import { hasEnvVars } from "@/utils/supabase/check-env-vars";
import Link from "next/link";
// import { Badge } from "./ui/badge";
// import { Button } from "./ui/button";
import { createClient } from "@/app/server";
import { hasEnvVars } from "@/app/supabase/check-env-vars";
// import { Badge } from "./badge";

export default async function AuthButton() {
  const {
    data: { user },
  } = await (await createClient()).auth.getUser();
  
  if (!hasEnvVars) {
    return (
      <>
        <div className="flex gap-4 items-center">
          <div>
            <p
              // variant={"default"}
              className="font-normal pointer-events-none"
            >
              Please update .env.local file with anon key and url
            </p>
          </div>
          <div className="flex gap-2">
            <button
              // asChild
              // size="sm"
              // variant={"outline"}
              className="opacity-75 cursor-none pointer-events-none"
            >
              <Link href="/sign-in">Sign in</Link>
            </button>
            <button
              // asChild
              // size="sm"
              // variant={"default"}
              className="opacity-100 cursor-none pointer-events-none"
            >
              <Link href="/sign-up">Sign up</Link>
            </button>
          </div>
        </div>
      </>
    );
  }
  return user ? (
    <div className="flex items-center gap-4">
      Hey, {user.email}!
      <form action={signOutAction}>
        <button type="submit" >
          Sign out
        </button>
      </form>
    </div>
  ) : (
    <div className="flex gap-2">
     
        <Link href="/sign-in">Sign in</Link>
     
      {/* <Button asChild size="sm" variant={"default"}> */}
        <Link href="/sign-up">Sign up</Link>
      {/* </Button> */}
    </div>
  );
}
