import Image from "next/image";

export default function BillingDashboard() {
  return (
    <div className="p-6">
      <div className="xl:flex gap-6">
        {/* LEFT COLUMN */}
        <div className="w-full xl:max-w-[457px]">
          {/* Current Subscription Plan */}
          <div className="bg-[#E1C258] text-black px-6 py-4 rounded-2xl relative flex justify-between">
            <div>
              <h3 className="font-semibold">Current Subscription Plan</h3>
              <p className="text-2xl font-bold mt-4">$100.00</p>
              <p className="mt-2">Company Plus</p>
              <button className="mt-2 bg-white text-black px-4 py-2 rounded-md font-semibold">
                Change Plan
              </button>
            </div>
            <Image
              src="/svg/star.svg"
              alt="star"
              width={32}
              height={32}
              className="absolute bottom-4 right-4"
            />
          </div>

          {/* Payment History */}
          <h3 className="text-white font-semibold mb-4 mt-6">
            Payment History
          </h3>
          <div className="space-y-4 w-full xl:max-w-[457px]">
            {/* Header */}
            <div className="grid grid-cols-[1fr_1fr_1fr_1fr] px-6 py-3 border border-yellow-500 rounded-xl text-white font-medium text-center whitespace-nowrap">
              <div>Amount</div>
              <div>Status</div>
              <div>Date</div>
              <div>Payment Method</div>
            </div>

            {/* Rows */}
            {[0, 1, 2].map((i) => {
              const statuses = [
                { text: "Pending", bg: "#625a3c", textColor: "#e1c258" },
                { text: "Paid", bg: "#2e4f32", textColor: "#5eb96f" },
                { text: "Declined", bg: "#5c2e2e", textColor: "#e56b6b" },
              ];
              const status = statuses[i];

              return (
                <div
                  key={i}
                  className="grid grid-cols-[1fr_1fr_1fr_1fr] items-center bg-[#2b2b2e] px-6 py-3 rounded-xl border border-[#3d3d3d] text-white text-center gap-2"
                >
                  <div>$65.00</div>
                  <div>
                    <span
                      className="text-xs px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: `${status.bg}33`,
                        color: status.textColor,
                      }}
                    >
                      {status.text}
                    </span>
                  </div>
                  <div>May 10, 2020</div>
                  <div className="flex justify-center items-center gap-2">
                    <span>Visa 5432</span>
                    <button className="bg-[#3d3d3d] p-2 rounded-md hover:bg-[#505050] transition">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-yellow-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex-1 space-y-10">
          {/* Payment Information */}
          <div className="border border-[#3D3D3D] p-6 rounded-2xl sm:mt-8 md:mt-0">
            <h3 className="text-[#e1c258] font-semibold mb-4 tracking-wider">
              Payment Information
            </h3>

            <div className="flex items-center justify-between">
              {/* Card info */}
              <div className="flex items-center gap-3">
                <Image
                  src="/png/master-card.png"
                  alt="card"
                  width={80}
                  height={44}
                  className="rounded-md object-cover"
                />
                <div>
                  <p className="text-white font-medium leading-6">
                    MasterCard 5432
                  </p>
                  <p className="text-sm text-gray-400 mt-1">Exp. Date 12/24</p>
                </div>
              </div>

              {/* Card action icon */}
              <button className="bg-[#e1c258] w-9 h-9 rounded-md flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.32153 1.42969C6.80057 1.42969 6.30095 1.63664 5.93257 2.00501C5.5642 2.37339 5.35725 2.87301 5.35725 3.39397V14.8225C5.35725 15.3435 5.5642 15.8431 5.93257 16.2115C6.30095 16.5799 6.80057 16.7868 7.32153 16.7868H14.4644C14.9854 16.7868 15.485 16.5799 15.8533 16.2115C16.2217 15.8431 16.4287 15.3435 16.4287 14.8225V3.39397C16.4287 2.87301 16.2217 2.37339 15.8533 2.00501C15.485 1.63664 14.9854 1.42969 14.4644 1.42969H7.32153ZM4.64296 3.42969C4.32042 3.59428 4.04965 3.84484 3.86058 4.15366C3.6715 4.46249 3.57147 4.81757 3.57153 5.17969V14.8225C3.57153 16.894 5.2501 18.5725 7.32153 18.5725H12.6787C13.0408 18.5726 13.3959 18.4726 13.7047 18.2835C14.0135 18.0944 14.2641 17.8237 14.4287 17.5011H7.32153C6.61113 17.5011 5.92983 17.2189 5.4275 16.7166C4.92517 16.2143 4.64296 15.5329 4.64296 14.8225V3.42969Z"
                    fill="#15161A"
                  />
                </svg>
              </button>
            </div>
          </div>
          {/* View Credits + Plan Selection */}
          <div className="border border-secondary p-6 rounded-2xl">
            <h3 className="text-primary font-semibold tracking-wider mb-2">
              View Credits
            </h3>
            <div className="w-full h-5 bg-[#D2BF91] rounded-full mb-4">
              <div
                className="h-5 w-[55%] rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #70602C 5.56%, #D2BF91 55.56%, #70602C 105.56%)",
                }}
              ></div>
            </div>
            <p className="text-sm mb-4">Using 0.55 GB from 1 GB included</p>
            <h3 className="text-primary font-semibold tracking-wider mb-2">
              Change Plan
            </h3>

            {/* <div className="space-y-3">
              <div className="bg-[#E1C258] text-black p-4 rounded-lg flex justify-between items-center gap-4 min-h-[60px] font-semibold">
                <span className="whitespace-nowrap">Basic Subscription</span>
                <span className="whitespace-nowrap">$199 / Month</span>
              </div>

              <div className="border border-secondary p-4 rounded-lg flex justify-between items-center gap-4 min-h-[60px] text-white">
                <span className="whitespace-nowrap">Plus Subscription </span>
                <span className="whitespace-nowrap">$299 / Month</span>
              </div>

              <div className="border border-secondary p-4 rounded-lg flex justify-between items-center gap-4 min-h-[60px] text-white">
                <span className="whitespace-nowrap">Advanced Subscription</span>
                <span className="whitespace-nowrap">$399 / Month</span>
              </div>
            </div> */}
            <div className="space-y-3">
              {[
                {
                  label: "Basic Subscription",
                  price: "$199 / Month",
                  active: true,
                },
                {
                  label: "Plus Subscription",
                  price: "$299 / Month",
                },
                {
                  label: "Advanced Subscription",
                  price: "$399 / Month",
                },
              ].map((plan, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-lg flex justify-between items-center gap-x-4 min-h-[60px] ${
                    plan.active
                      ? "bg-[#E1C258] text-black font-semibold"
                      : "border border-secondary text-white"
                  }`}
                >
                  <span className="whitespace-nowrap truncate">
                    {plan.label}
                  </span>
                  <span className="whitespace-nowrap truncate">
                    {plan.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
