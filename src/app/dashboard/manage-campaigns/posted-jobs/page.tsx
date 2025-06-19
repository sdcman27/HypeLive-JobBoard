"use client"
import Link from 'next/link';
import React from 'react';
// import { Briefcase, MapPin, Users, Clock, Eye, IndianRupee } from 'lucide-react';

export default function PostedJobs() {


//   const jobs = [
//     {
//       id: 1,
//       title: 'Commercial Dancer for Brand Campaign',
//       company: 'Creative Studio Mumbai',
//       location: 'Mumbai, India',
//       budget: '₹15,000 - ₹25,000',
//       postedDate: '2 days ago',
//       applicants: 12,
//       deadline: '5 days left',
//       description: 'Looking for energetic commercial dancer for upcoming brand campaign',
//       status: 'Active',
//       jobType: 'One-time Project'
//     },
//     {
//       id: 2,
//       title: 'Hip Hop Dancer for Music Video',
//       company: 'Rhythm Productions',
//       location: 'Delhi, India',
//       budget: '₹20,000 - ₹35,000',
//       postedDate: '1 day ago',
//       applicants: 8,
//       deadline: '3 days left',
//       description: 'Seeking skilled hip hop dancer for high-energy music video shoot',
//       status: 'Active',
//       jobType: 'Contract'
//     },
//     {
//       id: 3,
//       title: 'Contemporary Dancer for Theater',
//       company: 'Stage Arts Collective',
//       location: 'Bangalore, India',
//       budget: '₹12,000 - ₹18,000',
//       postedDate: '4 hours ago',
//       applicants: 3,
//       deadline: '1 week left',
//       description: 'Contemporary dancer needed for modern theater production',
//       status: 'Active',
//       jobType: 'Part-time'
//     },
//     {
//       id: 4,
//       title: 'Bollywood Dancers for Event',
//       company: 'Event Masters',
//       location: 'Pune, India',
//       budget: '₹8,000 - ₹15,000',
//       postedDate: '1 week ago',
//       applicants: 25,
//       deadline: 'Expired',
//       description: 'Multiple Bollywood dancers required for corporate event',
//       status: 'Closed',
//       jobType: 'Event Based'
//     },
//     {
//       id: 5,
//       title: 'Jazz Dancer for Commercial Shoot',
//       company: 'Media House Delhi',
//       location: 'Gurgaon, India',
//       budget: '₹18,000 - ₹28,000',
//       postedDate: '3 days ago',
//       applicants: 6,
//       deadline: '4 days left',
//       description: 'Professional jazz dancer for commercial advertisement shoot',
//       status: 'Active',
//       jobType: 'One-time Project'
//     }
//   ];

  return (
    <div className="min-h-screen bg-gray-900 p-4 pt-8 rounded-xl">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-500 rounded-full opacity-5 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-600 rounded-full opacity-5 blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent mb-4">
            Posted Job List
          </h1>
        </div>

        {/* Jobs List */}
          <Link href="/dashboard/manage-campaigns/posted-jobs/view-applicants" className='cursor-pointer hover:text-yellow-500'>Looking for Dancer for  Commercial </Link>
      

        {/* Bottom Info */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Click on any job to view details and manage applicants
          </p>
        </div>
      </div>
    </div>
  );
}
//   <div className="space-y-4">
//           {jobs.map((job, index) => (
//             <div
//               key={job.id}
//               className="group relative cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1"
//               onClick={handleViewJob}
//               style={{ animationDelay: `${index * 100}ms` }}
//             >
//               <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-2xl blur opacity-15 group-hover:opacity-30 transition duration-300"></div>
              
//               <div className="relative bg-gray-800/90 backdrop-blur-xl border border-gray-600/50 rounded-2xl p-6 overflow-hidden">
//                 <div className="absolute inset-0 opacity-5">
//                   <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white to-transparent rounded-full blur-2xl"></div>
//                 </div>

//                 <div className="relative z-10 flex items-center justify-between">
//                   <div className="flex items-center space-x-4">
//                     <div className="w-16 h-16 bg-golden rounded-full flex items-center justify-center text-gray-900 font-bold text-xl">
//                       <Briefcase className="w-8 h-8" />
//                     </div>

//                     <div>
//                       <h3 className="text-xl font-bold text-white mb-1 group-hover:text-yellow-300 transition-colors duration-300">
//                         {job.title}
//                       </h3>
//                       {/* <p className="text-gray-400 text-sm mb-2">{job.company}</p> */}
//                       <div className="flex items-center space-x-4 text-gray-400 text-sm">
//                         {/* <div className="flex items-center space-x-1">
//                           <MapPin className="w-4 h-4" />
//                           <span>{job.location}</span>
//                         </div> */}
//                         <div className="flex items-center space-x-1">
//                           <IndianRupee className="w-4 h-4" />
//                           <span>{job.budget}</span>
//                         </div>
//                         {/* <div className="flex items-center space-x-1">
//                           <Users className="w-4 h-4" />
//                           <span>{job.applicants} applicants</span>
//                         </div> */}
//                         <div className="flex items-center space-x-1">
//                           <Clock className="w-4 h-4" />
//                           <span>{job.postedDate}</span>
//                         </div>
//                       </div>
//                       <div className="mt-2">
//                         {/* <span className="text-yellow-300 text-sm font-medium">{job.jobType}</span>
//                         <span className="mx-2 text-gray-500">•</span>
//                         <span className="text-gray-300 text-sm">{job.description}</span> */}
//                         <span>Requirements</span>
//                         <span className="mx-2 text-gray-500">-</span>
//                         <span>UI/UX Design</span>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Right Section - Status & Action */}
//                   <div className="flex items-center space-x-4">
//                     <div className="text-right">
//                       {/* <div className={`px-3 py-1 rounded-full text-xs font-medium mb-2 ${
//                         job.status === 'Active' 
//                           ? 'bg-green-500/20 text-green-400' 
//                           : 'bg-red-500/20 text-red-400'
//                       }`}>
//                         {job.status}
//                       </div> */}
//                       {/* <div className={`text-xs ${
//                         job.deadline === 'Expired' 
//                           ? 'text-red-400' 
//                           : 'text-yellow-400'
//                       }`}>
//                         {job.deadline}
//                       </div> */}
//                     </div>
                    
//                     <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-all duration-300">
//                       <Eye className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>