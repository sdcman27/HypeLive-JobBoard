import UserListUi from "@/components/user-list-ui/userList-ui";

export default function ViewApplicants(){
    return(
        <main>
            <h1 className="text-lg sm:text-xl font-semibold mb-2">View Who applied </h1>
            <section className="bg-[#232428] p-4 rounded-lg overflow-x-hidden">
                <h2 className="font-semibold mt-2 mb-6">Looking for Dancer for  Commercial </h2>
                <div className="w-full overflow-x-auto space-y-4" style={{scrollbarWidth:"none"}}>
             <UserListUi imageUrl={"/dummy-user.avif"} alt={"user"} email={"test"} gender={"male"} category={"Music"} age={20} location={"Wakanda"} userName={"Seth"} />
             <UserListUi imageUrl={"/dummy-user.avif"} alt={"user"} email={"test"} gender={"male"} category={"Music"} age={20} location={"Wakanda"} userName={"Seth"} />
             <UserListUi imageUrl={"/dummy-user.avif"} alt={"user"} email={"test"} gender={"male"} category={"Music"} age={20} location={"Wakanda"} userName={"Seth"} />
             </div>
             </section>
        </main>
    )
}