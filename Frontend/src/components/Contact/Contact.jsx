// import React from 'react'
// export default function Contact() {
//     return (
//         <div className="relative flex items-top justify-center min-h-[700px] bg-white sm:items-center sm:pt-0">
//             <div className="max-w-6xl mx-auto sm:px-6 lg:px-8">
//                 <div className="mt-8 overflow-hidden">
//                     <div className="grid grid-cols-1 md:grid-cols-2">
//                         <div className="p-6 mr-2 bg-gray-100 sm:rounded-lg">
//                             <h1 className="text-3xl sm:text-4xl text-gray-800 font-extrabold tracking-tight">
//                                 Get in touch: 
//                             </h1>
//                             <p className="text-normal text-lg sm:text-xl font-medium text-gray-600 mt-2">
//                                 Fill in the form to start a conversation
//                             </p>

//                             <div className="flex items-center mt-8 text-gray-600">
//                                 <svg
//                                   xmlns="http://www.w3.org/2000/svg"
//                                   fill="#EF4444"  // Tailwind's red-500
//                                   viewBox="0 0 24 24"
//                                   className="w-8 h-8 text-red-500"
//                                 >
//                                 <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
//                            </svg>

//                                 <div className="ml-4 text-md tracking-wide font-semibold w-40">
//                                     Egra,East Mednapur
//                                 </div>
//                             </div>

//                             <div className="flex items-center mt-4 text-gray-600">
//                                 <svg
//                                   xmlns="http://www.w3.org/2000/svg"
//                                   viewBox="0 0 24 24"
//                                   className="w-8 h-8"
//                                   fill="#16a34a"  
//                                 >
//                                   <path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 012 4.18 2 2 0 014 2h3a2 2 0 012 1.72c.13.96.35 1.89.66 2.79a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.29-1.29a2 2 0 012.11-.45c.9.31 1.83.53 2.79.66A2 2 0 0122 16.92z" />
//                                 </svg>

//                                 <div className="ml-4 text-md tracking-wide font-semibold w-40">
//                                     9832242217
//                                 </div>
//                             </div>

//                             <div className="flex items-center mt-2 text-gray-600">
//                             <svg
//                                xmlns="http://www.w3.org/2000/svg"
//                                viewBox="0 0 48 48"
//                                className="w-8 h-8"
//                             >
//                                <path fill="#e53935" d="M4 12v24l10-9.6V21.6z" />
//                                <path fill="#fbc02d" d="M4 12l20 15L44 12H4z" />
//                                <path fill="#e53935" d="M44 12v24L34 26.4v-6.8z" />
//                                <path fill="#c62828" d="M34 26.4L24 33 14 26.4V21.6L24 29l10-7.4z" />
//                                <path fill="#fbc02d" d="M14 26.4L4 36h40L34 26.4 24 33z" />
//                            </svg>
//                                <div className="ml-4 text-md tracking-wide font-semibold w-40">
//                                         souravpradhan941@gmail.com
//                                </div>
//                         </div>

//                         </div>

//                         <form className="p-6 flex flex-col justify-center">
//                             <div className="flex flex-col">
//                                 <label for="name" className="hidden">
//                                     Full Name
//                                 </label>
//                                 <input
//                                     type="name"
//                                     name="name"
//                                     id="name"
//                                     placeholder="Full Name"
//                                     className="w-100 mt-2 py-3 px-3 rounded-lg bg-white border border-gray-400 text-gray-800 font-semibold focus:border-orange-500 focus:outline-none"
//                                 />
//                             </div>

//                             <div className="flex flex-col mt-2">
//                                 <label for="gmail" className="hidden">
//                                     Gmail
//                                 </label>
//                                 <input
//                                     type="gmail"
//                                     name="gmail"
//                                     id="gmail"
//                                     placeholder="Gmail"
//                                     className="w-100 mt-2 py-3 px-3 rounded-lg bg-white border border-gray-400 text-gray-800 font-semibold focus:border-orange-500 focus:outline-none"
//                                 />
//                             </div>

//                             <div className="flex flex-col mt-2">
//                                 <label for="tel" className="hidden">
//                                     Number
//                                 </label>
//                                 <input
//                                     type="tel"
//                                     name="tel"
//                                     id="tel"
//                                     placeholder="Telephone Number"
//                                     className="w-100 mt-2 py-3 px-3 rounded-lg bg-white border border-gray-400 text-gray-800 font-semibold focus:border-orange-500 focus:outline-none"
//                                 />
//                             </div>

//                             <button
//                                 type="submit"
//                                 className="md:w-32 bg-orange-700 hover:bg-blue-dark text-white font-bold py-3 px-6 rounded-lg mt-3 hover:bg-orange-600 transition ease-in-out duration-300"
//                             >
//                                 Submit
//                             </button>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }


// Contact.jsx
import React, { useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone) {
      Swal.fire({
        icon: "warning",
        title: "All fields are required",
        text: "Please fill name, email and phone.",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        "/api/v2/users/submit-contact",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
        },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Submitted",
        text: "Thanks! our team will contact you soon",
      });

      setForm({ name: "", email: "", phone: "" });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text:
          err.response?.data?.message ||
          err.message ||
          "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex items-top justify-center min-h-[700px] bg-white sm:items-center sm:pt-0">
      <div className="max-w-6xl mx-auto sm:px-6 lg:px-8">
        <div className="mt-8 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-6 mr-2 bg-gray-100 sm:rounded-lg">
              <h1 className="text-3xl sm:text-4xl text-gray-800 font-extrabold tracking-tight">
                Get in touch:
              </h1>
              <p className="text-normal text-lg sm:text-xl font-medium text-gray-600 mt-2">
                Fill in the form to start a conversation
              </p>

              <div className="flex items-center mt-8 text-gray-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="#EF4444"
                  viewBox="0 0 24 24"
                  className="w-8 h-8 text-red-500"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                </svg>

                <div className="ml-4 text-md tracking-wide font-semibold w-40">
                  Egra,East Mednapur
                </div>
              </div>

              <div className="flex items-center mt-4 text-gray-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-8 h-8"
                  fill="#16a34a"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 012 4.18 2 2 0 014 2h3a2 2 0 012 1.72c.13.96.35 1.89.66 2.79a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.29-1.29a2 2 0 012.11-.45c.9.31 1.83.53 2.79.66A2 2 0 0122 16.92z" />
                </svg>

                <div className="ml-4 text-md tracking-wide font-semibold w-40">
                  9832242217
                </div>
              </div>

              <div className="flex items-center mt-2 text-gray-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 48 48"
                  className="w-8 h-8"
                >
                  <path fill="#e53935" d="M4 12v24l10-9.6V21.6z" />
                  <path fill="#fbc02d" d="M4 12l20 15L44 12H4z" />
                  <path fill="#e53935" d="M44 12v24L34 26.4v-6.8z" />
                  <path
                    fill="#c62828"
                    d="M34 26.4L24 33 14 26.4V21.6L24 29l10-7.4z"
                  />
                  <path fill="#fbc02d" d="M14 26.4L4 36h40L34 26.4 24 33z" />
                </svg>
                <div className="ml-4 text-md tracking-wide font-semibold w-40">
                  souravpradhan941@gmail.com
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6 flex flex-col justify-center"
            >
              <div className="flex flex-col">
                <label htmlFor="name" className="hidden">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-100 mt-2 py-3 px-3 rounded-lg bg-white border border-gray-400 text-gray-800 font-semibold focus:border-orange-500 focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col mt-2">
                <label htmlFor="email" className="hidden">
                  Gmail
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Gmail"
                  value={form.email}
                  onChange={handleChange}
                  className="w-100 mt-2 py-3 px-3 rounded-lg bg-white border border-gray-400 text-gray-800 font-semibold focus:border-orange-500 focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col mt-2">
                <label htmlFor="phone" className="hidden">
                  Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  placeholder="Telephone Number"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-100 mt-2 py-3 px-3 rounded-lg bg-white border border-gray-400 text-gray-800 font-semibold focus:border-orange-500 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="md:w-32 bg-orange-700 hover:bg-blue-dark text-white font-bold py-3 px-6 rounded-lg mt-3 hover:bg-orange-600 transition ease-in-out duration-300 disabled:opacity-50"
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

