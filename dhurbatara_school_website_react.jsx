import React from "react";

export default function DhurbataraSchoolWebsite() {
  const notices = [
    {
      title: "Admission Open for 2083",
      date: "May 2026",
      desc: "Admissions are now open for Nursery to Grade 12."
    },
    {
      title: "SEE Preparation Classes",
      date: "April 2026",
      desc: "Special preparation classes are running for SEE students."
    },
    {
      title: "Scholarship Program",
      date: "March 2026",
      desc: "Scholarships available for talented and needy students."
    }
  ];

  const [teachers, setTeachers] = React.useState([
    {
      name: "Mr. Ram Bahadur Thapa",
      role: "Principal"
    },
    {
      name: "Mrs. Sita Sharma",
      role: "Science Teacher"
    },
    {
      name: "Mr. Hari Prasad",
      role: "Mathematics Teacher"
    },
    {
      name: "Mrs. Gita KC",
      role: "English Teacher"
    }
  ]);

  const [teacherName, setTeacherName] = React.useState("");
  const [teacherRole, setTeacherRole] = React.useState("");

  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  const addTeacher = () => {
    if (!teacherName || !teacherRole) return;

    setTeachers([
      ...teachers,
      {
        name: teacherName,
        role: teacherRole
      }
    ]);

    setTeacherName("");
    setTeacherRole("");
  };

  const deleteTeacher = (index) => {
    const updated = teachers.filter((_, i) => i !== index);
    setTeachers(updated);
  };

  const loginAdmin = () => {
    if (username === "admin" && password === "1234") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid Username or Password");
    }
  };

  const results = [
    {
      class: "SEE",
      year: "2082",
      passRate: "95%"
    },
    {
      class: "+2 Management",
      year: "2082",
      passRate: "92%"
    },
    {
      class: "+2 Science",
      year: "2082",
      passRate: "90%"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              Shree Dhurbatara Public Secondary School
            </h1>
          </div>

          <div className="hidden md:flex gap-6 font-medium">
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#notices" className="hover:text-blue-600">Notices</a>
            <a href="#teachers" className="hover:text-blue-600">Teachers</a>
            <a href="#results" className="hover:text-blue-600">Results</a>
            <a href="#admission" className="hover:text-blue-600">Admission</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-widest mb-3 text-blue-200">
              Welcome To
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Shree Dhurbatara Public Secondary School
            </h1>

            <p className="text-lg leading-relaxed mb-8">
              Empowering students with quality education, discipline, leadership, and innovation for a brighter future.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button className="bg-white text-blue-700 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition">
                Admission Open
              </button>

              <button className="border border-white px-6 py-3 rounded-2xl hover:bg-white hover:text-blue-700 transition">
                Explore School
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl">
            <div className="grid grid-cols-2 gap-6 text-center">
              <div>
                <h2 className="text-4xl font-bold">1500+</h2>
                <p>Students</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">50+</h2>
                <p>Teachers</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">95%</h2>
                <p>SEE Pass Rate</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">25+</h2>
                <p>Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">About Our School</h2>

          <p className="text-lg leading-relaxed mb-6">
            Shree Dhurbatara Public Secondary School is dedicated to providing high-quality education and developing responsible citizens. We focus on academic excellence, extracurricular activities, leadership development, and moral education.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl shadow-md">
              <h3 className="font-bold text-xl mb-2">Vision</h3>
              <p>Quality education for every student.</p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-md">
              <h3 className="font-bold text-xl mb-2">Mission</h3>
              <p>Build skilled and disciplined future leaders.</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-10">
          <h3 className="text-3xl font-bold mb-6 text-blue-700">
            Why Choose Us?
          </h3>

          <div className="space-y-4 text-lg">
            <p>✔ Experienced & Qualified Teachers</p>
            <p>✔ Smart Classroom Environment</p>
            <p>✔ Computer & Science Labs</p>
            <p>✔ Sports & Cultural Activities</p>
            <p>✔ Safe & Disciplined Campus</p>
            <p>✔ Excellent SEE Results</p>
          </div>
        </div>
      </section>

      {/* Notices */}
      <section id="notices" className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Latest Notices</h2>
            <p className="text-gray-600 mt-3">Important updates and announcements</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {notices.map((notice, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl transition"
              >
                <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-5 flex items-center justify-center text-3xl font-bold text-blue-700">
                  📢
                </div>

                <h3 className="text-xl font-bold mb-2">{notice.title}</h3>
                <p className="text-sm text-gray-500 mb-3">{notice.date}</p>
                <p className="text-gray-600">{notice.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section id="teachers" className="bg-blue-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Our Teachers</h2>
            <p className="text-gray-600 mt-3">Dedicated educators shaping the future</p>
          </div>

          {!isLoggedIn ? (
            <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-8 mb-12">
              <h3 className="text-2xl font-bold mb-6 text-center">Admin Login</h3>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full border p-4 rounded-2xl text-gray-800"
                />

                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border p-4 rounded-2xl text-gray-800"
                />

                <button
                  onClick={loginAdmin}
                  className="w-full bg-blue-700 text-white py-3 rounded-2xl font-bold hover:bg-blue-800 transition"
                >
                  Login
                </button>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto bg-blue-700 text-white rounded-3xl shadow-2xl p-8 mb-12">
              <h3 className="text-2xl font-bold mb-6">Add New Teacher</h3>

              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Teacher Name"
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  className="p-4 rounded-2xl text-gray-800"
                />

                <input
                  type="text"
                  placeholder="Teacher Role"
                  value={teacherRole}
                  onChange={(e) => setTeacherRole(e.target.value)}
                  className="p-4 rounded-2xl text-gray-800"
                />

                <button
                  onClick={addTeacher}
                  className="bg-white text-blue-700 rounded-2xl font-bold hover:scale-105 transition"
                >
                  Add Teacher
                </button>
              </div>

              <div className="mt-8 grid md:grid-cols-4 gap-4 text-center">
                <div className="bg-white/20 p-5 rounded-2xl">
                  <h3 className="text-3xl font-bold">{teachers.length}</h3>
                  <p>Total Teachers</p>
                </div>

                <div className="bg-white/20 p-5 rounded-2xl">
                  <h3 className="text-3xl font-bold">1500+</h3>
                  <p>Students</p>
                </div>

                <div className="bg-white/20 p-5 rounded-2xl">
                  <h3 className="text-3xl font-bold">95%</h3>
                  <p>Pass Rate</p>
                </div>

                <div className="bg-white/20 p-5 rounded-2xl">
                  <h3 className="text-3xl font-bold">50+</h3>
                  <p>Staff Members</p>
                </div>
              </div>
            </div>
          )}

          <div className="grid md:grid-cols-4 gap-8">
            {teachers.map((teacher, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl transition relative"
              >
                {isLoggedIn && (
                  <button
                    onClick={() => deleteTeacher(index)}
                    className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-xl text-sm"
                  >
                    Delete
                  </button>
                )}

                <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-5 flex items-center justify-center text-3xl font-bold text-blue-700">
                  {teacher.name.charAt(0)}
                </div>

                <h3 className="text-xl font-bold mb-2">{teacher.name}</h3>
                <p className="text-gray-600">{teacher.role}</p>

                <div className="mt-5">
                  <button className="bg-blue-700 text-white px-4 py-2 rounded-xl hover:bg-blue-800 transition">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Academic Results</h2>
            <p className="text-gray-600 mt-3">Our recent achievements</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {results.map((result, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl transition"
              >
                <h3 className="text-2xl font-bold mb-3">{result.class}</h3>
                <p className="text-lg mb-2">Year: {result.year}</p>
                <p className="text-5xl font-bold">
                  {result.passRate}
                </p>
                <p className="mt-2">Pass Rate</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Online Admission Form */}
      <section id="admission" className="max-w-7xl mx-auto py-20 px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Online Admission</h2>
            <p className="text-lg leading-relaxed mb-6">
              Fill out the online admission form to apply for admission at Shree Dhurbatara Public Secondary School.
            </p>

            <div className="space-y-4 text-lg">
              <p>✔ Nursery to Grade 12 Admissions</p>
              <p>✔ Scholarship Opportunities</p>
              <p>✔ Fast Online Registration</p>
              <p>✔ Experienced Faculty</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Admission Form</h3>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Student Full Name"
                className="w-full border p-4 rounded-2xl"
              />

              <input
                type="text"
                placeholder="Class Applying For"
                className="w-full border p-4 rounded-2xl"
              />

              <input
                type="text"
                placeholder="Parent Contact Number"
                className="w-full border p-4 rounded-2xl"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border p-4 rounded-2xl"
              />

              <textarea
                rows="4"
                placeholder="Additional Information"
                className="w-full border p-4 rounded-2xl"
              ></textarea>

              <button className="w-full bg-blue-700 text-white py-4 rounded-2xl font-semibold hover:bg-blue-800 transition">
                Submit Admission Form
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">School Gallery</h2>
            <p className="text-gray-600 mt-3">Activities and campus highlights</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="h-72 bg-gradient-to-br from-blue-200 to-blue-500 rounded-3xl shadow-xl flex items-center justify-center text-2xl font-bold text-white">
              Classroom
            </div>

            <div className="h-72 bg-gradient-to-br from-green-200 to-green-500 rounded-3xl shadow-xl flex items-center justify-center text-2xl font-bold text-white">
              Sports
            </div>

            <div className="h-72 bg-gradient-to-br from-purple-200 to-purple-500 rounded-3xl shadow-xl flex items-center justify-center text-2xl font-bold text-white">
              Cultural Program
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-gray-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold mb-6">Contact Us</h2>

            <div className="space-y-4 text-lg">
              <p>📍 Dodhara Chandani Municipality, Nepal</p>
              <p>📞 +977-9746482068</p>
              <p>✉️ info@dhurbataraschool.edu.np</p>
              <p>🕒 Sunday - Friday : 10 AM - 4 PM</p>
            </div>
          </div>

          <div className="bg-white text-gray-800 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Send Message</h3>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border p-4 rounded-2xl"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border p-4 rounded-2xl"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full border p-4 rounded-2xl"
              ></textarea>

              <button className="bg-blue-700 text-white px-6 py-4 rounded-2xl font-semibold hover:bg-blue-800 transition w-full">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-6 text-center text-sm">
        © 2026 Shree Dhurbatara Public Secondary School. All rights reserved.
      </footer>
    </div>
  );
}