// import React from 'react'
// import {Link} from 'react-router-dom'
// export default function Home() {
//     return (
//         <div className="mx-auto w-full max-w-7xl">
//             <aside className="relative overflow-hidden text-black rounded-lg sm:mx-16 mx-2 sm:py-16">
//                 <div className="relative z-10 max-w-screen-xl px-4  pb-20 pt-10 sm:py-24 mx-auto sm:px-6 lg:px-8">
//                     <div className="max-w-xl sm:mt-1 mt-80 space-y-8 text-center sm:text-right sm:ml-auto">
//                         <h2 className="text-4xl font-bold sm:text-5xl">
//                             Download Now
//                             <span className="hidden sm:block text-4xl">Linkdin</span>
//                         </h2>
//                         <ul>
//   <li>
//     <a
//       href="https://members.linkedin.com/en-gb/download-the-linkedin-app"
//       target="_blank"
//       rel="noopener noreferrer"
//       className="inline-flex text-white items-center px-6 py-3 font-medium bg-orange-700 rounded-lg hover:opacity-75"
//     >
//       <svg
//         fill="white"
//         width="24"
//         height="24"
//         xmlns="http://www.w3.org/2000/svg"
//         fillRule="evenodd"
//         clipRule="evenodd"
//       >
//         <path d="M1.571 23.664l10.531-10.501 3.712 3.701-12.519 6.941c-.476.264-1.059.26-1.532-.011l-.192-.13zm9.469-11.56l-10.04 10.011v-20.022l10.04 10.011zm6.274-4.137l4.905 2.719c.482.268.781.77.781 1.314s-.299 1.046-.781 1.314l-5.039 2.793-4.015-4.003 4.149-4.137zm-15.854-7.534c.09-.087.191-.163.303-.227.473-.271 1.056-.275 1.532-.011l12.653 7.015-3.846 3.835-10.642-10.612z" />
//       </svg>
//       &nbsp; Download now
//     </a>
//   </li>
// </ul>

                        

//                     </div>
//                 </div>

//                 <div className="absolute inset-0 w-full sm:my-20 sm:pt-1 pt-12 h-full ">
//                     <img className="w-96" src="https://i.pinimg.com/originals/87/f2/ec/87f2ec93e7e4d9b4a9331a8b7042fae1.png" alt="image1" />
//                 </div>
//             </aside>

//             <div className="grid  place-items-center sm:mt-20">
//                 <img className="sm:w-96 w-48" src="https://plus.unsplash.com/premium_photo-1661760878187-9ef7baa8edb3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="image2" />
//             </div>

//            <h2 className="text-center text-2xl sm:text-5xl py-10 font-medium">
//   <a
//     href="https://www.linkedin.com/in/sourav-pradhan-018591341"
//     target="_blank"
//     rel="noopener noreferrer"
//     className="text-blue-600 hover:underline"
//   >
//      My LinkedIn Profile
//   </a>
// </h2>



//         </div>
//     );
// }

// HomePage.jsx

// HomePage.jsx
import React from "react";

const FeatureCard = ({ icon, title, desc, accent }) => (
  <div className="flex-1 min-w-[220px] bg-white rounded-xl shadow-md p-6 flex flex-col gap-3">
    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100">
      {icon}
    </div>
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-sm text-gray-600 flex-1">{desc}</p>
    {accent && (
      <div className="text-xs font-medium text-orange-600">{accent}</div>
    )}
  </div>
);

const Step = ({ icon, title, desc }) => (
  <div className="flex flex-col items-center text-center gap-2 max-w-[180px]">
    <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gray-100">
      {icon}
    </div>
    <h4 className="font-semibold">{title}</h4>
    <p className="text-xs text-gray-600">{desc}</p>
  </div>
);

export default function HomePage() {
  return (
    <div className="w-full bg-gray-50 text-slate-900">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Showcase Your Professional Profile in One Place
          </h1>
          <p className="mt-4 text-lg text-gray-700 max-w-xl">
            Easily link and display your LinkedIn and GitHub profiles in a
            single, streamlined snapshot that you can share with anyone.
          </p>
        </div>
        <div className="flex-1 flex justify-center">
          {/* Mock profile cards */}
          <div className="relative w-full max-w-md">
            <div className="absolute top-0 right-0 transform translate-x-6 -translate-y-6 bg-white rounded-xl shadow-lg p-4 w-48">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-blue-500 w-10 h-10 flex items-center justify-center text-white">
                  JD
                </div>
                <div>
                  <div className="font-semibold">John Doe</div>
                  <div className="text-xs text-gray-500">Web Developer</div>
                </div>
              </div>
              <div className="mt-3 text-xs text-gray-600">
                • React · Node.js<br />
                • Open Source Contributor
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-xl p-6 mt-12">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-gray-800 w-12 h-12 flex items-center justify-center text-white">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.54 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.58.82-2.14-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.63 7.63 0 0 1 2-.27c.68.003 1.36.093 2 .27 1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.14 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.003 8.003 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold">ottoat</div>
                  <div className="text-xs text-gray-500">GitHub</div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Features</h2>
            <p className="mt-2 text-gray-600">
              The tools you need to consolidate and share your professional
              identity.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 justify-center">
            <FeatureCard
              icon={
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <path d="M10 14l2-2 2 2m0-4l-2-2-2 2" />
                  <path d="M4 6h16v12H4z" />
                </svg>
              }
              title="Connect Your Profiles"
              desc="Seamlessly integrate your LinkedIn and GitHub accounts."
            />
            <FeatureCard
              icon={
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a7.4 7.4 0 0 1 0-6M4.6 9a7.4 7.4 0 0 1 0 6" />
                </svg>
              }
              title="Compact View"
              desc="See your key professional info in a clean, concise layout."
            />
            <FeatureCard
              icon={
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <path d="M10 14l5-5-5-5" />
                  <path d="M5 9h14v6H5z" />
                </svg>
              }
              title="Share Easily"
              desc="Quickly share your unified profile with anyone via a single link."
            />
            <FeatureCard
              icon={
                <svg
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <rect x="3" y="7" width="18" height="11" rx="2" />
                  <path d="M7 7V5a5 5 0 0 1 10 0v2" />
                </svg>
              }
              title="Secure & Private"
              desc="Your data is safe, and you control what information is displayed."
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-10">
          <div className="text-center">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="mt-2 text-gray-600">
              Get up and running in three simple steps.
            </p>
          </div>
          <div className="flex flex-wrap gap-8 justify-center">
            <Step
              icon={
                <svg
                  width="24"
                  height="24"
                  fill="currentColor"
                  className="w-8 h-8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                </svg>
              }
              title="Sign up"
              desc="Sign up or log in to your account."
            />
            <Step
              icon={
                <svg
                  width="24"
                  height="24"
                  fill="currentColor"
                  className="w-8 h-8"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M5 12h14M12 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
              title="Connect Profiles"
              desc="Link your LinkedIn and GitHub accounts."
            />
            <Step
              icon={
                <svg
                  width="24"
                  height="24"
                  fill="currentColor"
                  className="w-8 h-8"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M4 12h16M12 8l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
              title="Share"
              desc="Share your unified profile with others."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-50 py-16">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10 rounded-xl">
          <div className="flex-1">
            <h2 className="text-4xl font-bold">
              Create Your Professional Profile Card Today
            </h2>
            <p className="mt-3 text-gray-700">
              Sign up and you control what information is displayed. Compact,
              shareable, and secure—your professional identity simplified.
            </p>
          </div>
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col gap-4">
              <div className="text-xl font-semibold">Ready to begin?</div>
              <p className="text-sm text-gray-600">
                Connect your accounts, customize visibility, and share your
                profile in seconds.
              </p>
              {/* button intentionally removed as requested */}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}




