import CustomTable from "@/components/custom-table/custom-table";
import JobCard from "@/components/job-card/JobCard";

const headers = [
  "Name",
  "Gender",
  "Email",
  "Category",
  "Age",
  "Location",
  "More",
];

const applicantData = [
  {
    imageUrl: "/dummy-user.avif",
    userName: "Jason Price",
    email: "jason@gmail.com",
    gender: "Female",
    category: "Dance (Hip-Hop)",
    age: 25,
    location: "Miami, Florida",
  },
  {
    imageUrl: "/dummy-user.avif",
    userName: "Duane Dean",
    email: "duane@gmail.com",
    gender: "Female",
    category: "Dance (Hip-Hop)",
    age: 25,
    location: "Miami, Florida",
  },
];

const applicantCardData = [
  {
    title: "Dancer for Google Commercial",
    company: "UX Designer, Google Pay",
    location: "Shanghai China",
    views: 240,
    type: "Full-time",
    applied: 5,
    term: "Contract",
    salary: "$30,000",
    logo: "/png/google.png",
  },
];

export default function ViewApplicants() {
  return (
    <>
      <h1 className="text-lg sm:text-xl font-semibold mb-4">
        View Who applied
      </h1>

      <main className="min-h-screen bg-[#232428] px-6 py-10 text-white space-y-6  rounded-2xl">
        <div className="space-y-6 max-w-5xl mx-auto">
          {applicantCardData.map((applicant, idx) => (
            <JobCard key={idx} {...applicant} />
          ))}
        </div>

        <CustomTable data={applicantData} headers={headers} />
      </main>
    </>
  );
}
