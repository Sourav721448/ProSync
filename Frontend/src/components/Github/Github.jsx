// components/Github/Github.jsx
import React, { useState, useEffect } from 'react';
import { useLoaderData, useLocation } from 'react-router-dom';
import AddGithubForm from './AddGithubForm';

function Github() {
  const data = useLoaderData();
  const location = useLocation();
  const [showForm, setShowForm] = useState(false);

  const toggleForm = () => setShowForm(!showForm);

  return (
    <div className="bg-gray-100 min-h-screen p-8 relative">
      <h1 className="text-3xl font-bold text-center mb-6">GitHub Profile Details</h1>

      {/* Show Add Github Button only if no GitHub username or user is on /github */}
      {!data || data.message === 'no_github_id' ? (
        <div className="text-center mb-6">
          <p className="text-red-500 mb-2">No GitHub ID provided. Please add your GitHub username.</p>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={toggleForm}
          >
            Add GitHub
          </button>
        </div>
      ) : null}

      {/* Show the Add GitHub form if toggled */}
      {showForm && <AddGithubForm onSuccess={() => window.location.reload()} onClose={toggleForm} />}

      {data && data.message !== 'no_github_id' && (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow">
          <div className="flex items-center space-x-6 mb-6">
            <img
              src={data.avatar_url}
              alt="GitHub Avatar"
              className="w-32 h-32 rounded-full border-4 border-gray-300"
            />
            <div>
              <h2 className="text-2xl font-semibold">{data.name || data.login}</h2>
              <p className="text-gray-600">@{data.login}</p>
              <p className="text-sm text-gray-500">{data.bio}</p>
            </div>
          </div>

          <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-800">
            <li><strong>Followers:</strong> {data.followers}</li>
            <li><strong>Following:</strong> {data.following}</li>
            <li><strong>Public Repos:</strong> {data.public_repos}</li>
            <li><strong>Public Gists:</strong> {data.public_gists}</li>
            <li><strong>Location:</strong> {data.location || 'N/A'}</li>
            <li><strong>Company:</strong> {data.company || 'N/A'}</li>
            <li><strong>Blog:</strong> {data.blog ? <a href={data.blog} target="_blank" rel="noreferrer" className="text-blue-600 underline">{data.blog}</a> : 'N/A'}</li>
            <li><strong>Twitter:</strong> {data.twitter_username ? <a href={`https://twitter.com/${data.twitter_username}`} target="_blank" rel="noreferrer" className="text-blue-600 underline">@{data.twitter_username}</a> : 'N/A'}</li>
            <li><strong>GitHub Profile:</strong> <a href={data.html_url} target="_blank" rel="noreferrer" className="text-blue-600 underline">View Profile</a></li>
            <li><strong>Created At:</strong> {new Date(data.created_at).toLocaleDateString()}</li>
            <li><strong>Updated At:</strong> {new Date(data.updated_at).toLocaleDateString()}</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default Github;

// Loader
export const GithubInfoLoader = async () => {
  const userResponse = await fetch('/api/v2/users/UserDetails', {
    credentials: 'include',
  });

  if (!userResponse.ok) throw new Error('Failed to fetch user details');

  const userData = await userResponse.json();
  const githubUsername = userData?.data?.github;

  if (!githubUsername) {
    return { message: 'no_github_id' };
  }

  const githubResponse = await fetch(`https://api.github.com/users/${githubUsername}`);
  if (!githubResponse.ok) throw new Error('Failed to fetch GitHub profile');

  return githubResponse.json();
};
