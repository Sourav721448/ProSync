// // App.jsx
// import { useState } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Header from './components/Header/Header.jsx';
// import Home from './components/Home/Home.jsx';
// import About from './components/About/About.jsx';
// import Contact from './components/Contact/Contact.jsx';
// import Github, { GithubInfoLoader } from './components/Github/Github.jsx';
// import LinkedIn, { LinkedinInfoLoader } from './components/Linkedin/Linkedin.jsx';

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [showLogin, setShowLogin] = useState(false);
//   const [showRegister, setShowRegister] = useState(false);

//   return (
//     <Router>
//       <Header
//         isLoggedIn={isLoggedIn}
//         setIsLoggedIn={setIsLoggedIn}
//         showLogin={showLogin}
//         setShowLogin={setShowLogin}
//         showRegister={showRegister}
//         setShowRegister={setShowRegister}
//       />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/github" element={<Github />} loader={GithubInfoLoader} />
//         <Route path="/linkedin" element={<LinkedIn />} loader={LinkedinInfoLoader} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// App.jsx
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header.jsx";
import Home from "./components/Home/Home.jsx";
import About from "./components/About/About.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Github, { GithubInfoLoader } from "./components/Github/Github.jsx";
import LinkedIn, { LinkedinInfoLoader } from "./components/Linkedin/Linkedin.jsx";

// ✅ Redirect before React renders anything
if (window.location.pathname !== "/") {
  window.location.replace("/");
}

export default function App() {
  // ✅ Always start logged out after refresh
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <Router>
      <Header
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        showLogin={showLogin}
        setShowLogin={setShowLogin}
        showRegister={showRegister}
        setShowRegister={setShowRegister}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/github" element={<Github />} loader={GithubInfoLoader} />
        <Route
          path="/linkedin"
          element={<LinkedIn />}
          loader={LinkedinInfoLoader}
        />
      </Routes>
    </Router>
  );
}
