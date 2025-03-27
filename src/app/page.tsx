import Link from "next/link";

export default function Home() {
  return (
    <div className="p-4">
      <h2 className="font-semibold text-2xl">Coming soon..!!</h2>
      <p className="mt-2">Use /dashboard path.</p>
      <p>Or you can visit: 

        <Link href={"/dashboard"} className="underline text-blue-700"> Dashboard</Link>
      </p>
    </div>

  );
}
