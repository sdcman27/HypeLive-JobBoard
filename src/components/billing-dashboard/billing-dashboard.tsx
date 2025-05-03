import Image from "next/image";

export default function BillingDashboard() {
    return (
        <div className="p-6">
            <div className="max-w-7xl mx-auto grid xl:grid-cols-[1.3fr_1fr] gap-6">
                <div>
                    {/* Current Subscription */}
                    <div className="bg-[#E1C258] max-w-[457px] text-black px-6 py-4 rounded-2xl relative flex gap-4">
                        <div>
                        <h3 className="font-semibold">Current Subscription Plan</h3>
                        <p className="text-2xl font-bold mt-2">$100.00</p>
                        <p className="mt-2">Company Plus</p>
                        <button className="mt-2 bg-white text-black px-4 py-2 rounded-md font-semibold">
                            Change Plan
                        </button>
                        </div>
                        <div>
                            <Image src={"/png/invoice.png"} alt="invoice" width={130} height={150} />
                        </div>
                        <Image src={"/svg/star.svg"} alt="star" width={32} height={32} className="absolute bottom-4 right-4" />

                    </div>
                    {/* Payment History */}
                        <h3 className="text-white font-semibold mb-4 mt-6">Payment History</h3>
                        <div className="overflow-hidden w-[90%] lg:w-full">
                    <div className="md:col-span-3 max-w-[457px] w-full border border-secondary p-6 rounded-2xl mt-4 overflow-x-auto" style={{scrollbarWidth:"thin"}}>
                        <div className="grid w-max  grid-cols-[0.8fr_0.8fr_1.3fr_1.2fr_1fr] gap-4 text-sm font-medium text-yellow-400 border-b border-gray-600 pb-2 mb-2">
                            <div className="w-[120px]">Amount</div>
                            <div className="w-[60px]">Status</div>
                            <div className="w-[80px]">Recipient</div>
                            <div className="w-[60px]">Date</div>
                            <div className="w-[120px]">Payment Method</div>
                        </div>

                        {/* Sample rows */}
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="grid grid-cols-[0.8fr_0.8fr_1.3fr_1.2fr_1fr] gap-4 w-max items-center text-sm py-2 border-b border-gray-700">
                                <div className="w-[120px]">$65.00</div>
                                <div className="w-[60px]">
                                    <span className="bg-[#625a3c] text-[#e1c258] px-2 py-1 rounded-full text-xs">Pending</span>
                                </div>
                                <div className="flex items-center gap-2 w-[100px]">
                                    {/* <img src="/avatar.jpg" alt="User" className="w-6 h-6 rounded-full" /> */}
                                    <span className="whitespace-nowrap">Gabriel Banks</span>
                                </div>
                                <div className="w-[120px]">May 10, 2020</div>
                                <div className="flex justify-between items-center w-[120px]">
                                    <span>Visa 5432</span>
                                    <span className="ml-2">⬇</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    </div>
                </div>
                <div>
                    {/* Payment Info */}
                    <div className="border border-secondary p-6 rounded-2xl mb-4">
                        <h3 className="text-primary font-semibold mb-4 tracking-wider">Payment Information</h3>
                        <div className="flex items-center justify-between">
                            <div className="flex gap-2">                       
                                 <Image src={"/png/master-card.png"} alt="card" width={80} height={20} />
                                <div>
                                    <p>MasterCard 5432</p>
                                    <p className="text-gray-400 text-sm">Exp. Date 12/24</p>
                                </div>
                            </div>

                            <Image src={"/svg/card.svg"} alt="card" width={36} height={36} />
                        </div>
                    </div>

                    {/* Credits */}
                    <div className="md:col-span-1 border border-secondary p-6 rounded-2xl">
                        <h3 className="text-primary font-semibold tracking-wider mb-2">View Credits</h3>
                        <div className="w-full h-2 bg-gray-700 rounded-full mb-4">
                            <div className="h-2 bg-primary w-[55%] rounded-full"></div>
                        </div>
                        <p className="text-sm mb-4">
                            Using 0.55 GB from 1 GB included
                        </p>
                        <div className="space-y-3">
                            <div className="bg-primary text-black p-4 rounded-lg flex justify-between font-semibold">
                                <span>Silver Membership</span>
                                <span>₹999 / Year</span>
                            </div>
                            <div className="border border-secondary p-4 rounded-lg flex justify-between">
                                <span>Gold Membership</span>
                                <span>₹999 / Year</span>
                            </div>
                            <div className="border border-secondary p-4 rounded-lg flex justify-between items-center">
                                <span>Platinum Membership</span>
                                <div className="flex items-center gap-2">
                                    <span>₹999 / Year</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
