
import { useEffect, useState } from "react";
import AddLinkedInForm from "./AddLinkedInForm";

function Linkedin() {
  const [linkedinUrl, setLinkedinUrl] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8000/api/v2/users/UserDetails", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setLinkedinUrl(data?.data?.linkedin))
      .catch((err) => console.error("Error fetching LinkedIn:", err));
  }, []);

  const handleSuccess = (newUrl) => {
    // If backend returns object with linkedin, unwrap it; otherwise assume string
    const updated = typeof newUrl === "string" ? newUrl : newUrl?.linkedin;
    if (updated) {
      setLinkedinUrl(updated);
    }
    setShowForm(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">LinkedIn Profile</h1>

      {linkedinUrl ? (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-2">
          <div className="flex-1">
            <p className="flex items-center gap-2 mb-1">
              <span className="text-green-600">✅</span> Your LinkedIn profile:
            </p>
          </div>
          <div className="flex gap-2">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-5 py-3"
            >
              View Profile
            </a>
            <button
              onClick={() => setShowForm(true)}
              className="inline-block bg-white border border-blue-600 text-blue-600 font-medium rounded-lg px-5 py-3 hover:bg-blue-50"
            >
              Update LinkedIn URL
            </button>
          </div>
        </div>
      ) : (
        <div className="mb-4">
          <p className="flex items-center gap-2">
            <span className="text-red-600">❌</span> No LinkedIn URL provided. Please add your profile URL.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Add LinkedIn URL
          </button>
        </div>
      )}

      {showForm && <AddLinkedInForm onSuccess={handleSuccess} />}
    </div>
  );
}

export default Linkedin;

export const LinkedinInfoLoader = async () => {
  const userResponse = await fetch("/api/v2/users/UserDetails", {
    credentials: "include",
  });

  if (!userResponse.ok) throw new Error("Failed to fetch user details");

  const userData = await userResponse.json();
  const linkedinURL = userData?.data?.linkedin;

  if (!linkedinURL) {
    return { message: "no_linkedin_url" };
  }

  const linkedInResponse = await fetch(
    `http://localhost:8000/api/v2/linkedin/scrape`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ linkedinUrl: linkedinURL }),
    }
  );

  if (!linkedInResponse.ok) {
    return { message: "no_linkedin_url" };
  }

  return linkedInResponse.json();
};
