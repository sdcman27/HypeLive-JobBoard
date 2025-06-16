import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import QueryProvider from "../QueryProvider";
import Header from "@/components/header/header";
import Sidebar from "@/components/sidebar/sidebar";
import { createClient } from "../server";
import { isSuperAdmin } from "@/lib/actions/userActions";
import { redirect } from "next/navigation";
import { ToastContainer } from "react-toastify";

export const metadata: Metadata = {
  title: "Talent Hub",
  description: "app",
};

const nunito_Sans = Nunito_Sans({
  weight: "400",
  subsets: ["latin"],
});



export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  await isSuperAdmin()

  if (!user) {
    return redirect("/");
  }

  return (
    <main className={`${nunito_Sans.className} flex min-h-[96vh]`}>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
      />
      <header className="fixed top-0 left-0 right-0 z-40 w-full">
        <Header />

      </header>
      <aside
        className="
            fixed 
            top-8 
            mt-2
            bottom-0 
            left-0  bg-black
            w-18  
            md:w-60 
            shadow-md 
            transition-transform 
            duration-300 
            z-30    
          "
      >
        <Sidebar />
      </aside>

      <main
        className="
            flex-grow 
            ml-16
            mr-4
            md:ml-60
            w-full 
            md:w-[calc(100%-12rem)]  
            transition-all 
            duration-300
            sm:mt-8
            mt-10
            sm:p-4
            p-2
            relative top-6
          "
          style={{width:"-webkit-fill-available"}}
      >
        <QueryProvider>
          {children}
        </QueryProvider>
      </main>
    </main>
  );
}
