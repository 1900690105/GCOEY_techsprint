import React, { useState } from "react";
import { Search } from "lucide-react";

function TrainingTeacher() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const data = {
    ruralEducationCourses: [
      {
        courseId: "RE107",
        title: "How to Create Power point presentation?",
        description:
          "Learn creative and practical teaching methods tailored for resource-limited rural schools.",
        targetAudience: "Primary and Secondary School Teachers",
        durationWeeks: 6,
        mode: "Online + Offline",
        language: "Hindi, English",
        learningOutcomes: [
          "Design low-cost teaching aids",
          "Engage students through interactive learning",
          "Adapt curriculum for local context",
        ],
      },
      {
        courseId: "RE106",
        title:
          "Innovative Teaching Methods:Use of Digital Tools for Rural Schools",
        description:
          "Learn creative and practical teaching methods tailored for resource-limited rural schools.",
        targetAudience: "Primary and Secondary School Teachers",
        durationWeeks: 6,
        mode: "Online + Offline",
        language: "Hindi, English",
        learningOutcomes: [
          "Design low-cost teaching aids",
          "Uses digital tools effectively",
          "Engage students through interactive learning",
          "Adapt curriculum for local context",
        ],
      },
      {
        courseId: "RE107",
        title: "How to Create Power point presentation?",
        description:
          "Learn creative and practical teaching methods tailored for resource-limited rural schools.",
        targetAudience: "Primary and Secondary School Teachers",
        durationWeeks: 6,
        mode: "Online + Offline",
        language: "Hindi, English",
        learningOutcomes: [
          "Design low-cost teaching aids",
          "Engage students through interactive learning",
          "Adapt curriculum for local context",
        ],
      },
      {
        courseId: "RE108",
        title: "How to Students assisment to test their knowledge?",
        description:
          "Learn creative and practical teaching methods tailored for resource-limited rural schools.",
        targetAudience: "Primary and Secondary School Teachers",
        durationWeeks: 6,
        mode: "Online + Offline",
        language: "Hindi, English",
        learningOutcomes: [
          "Design low-cost teaching aids",
          "Engage students through interactive learning",
          "Adapt curriculum for local context",
        ],
      },
      {
        courseId: "RE101",
        title: "Innovative Teaching Methods for Rural Schools",
        description:
          "Learn creative and practical teaching methods tailored for resource-limited rural schools.",
        targetAudience: "Primary and Secondary School Teachers",
        durationWeeks: 6,
        mode: "Online + Offline",
        language: "Hindi, English",
        learningOutcomes: [
          "Design low-cost teaching aids",
          "Engage students through interactive learning",
          "Adapt curriculum for local context",
        ],
      },
      {
        courseId: "RE102",
        title: "Digital Literacy for Rural Educators",
        description:
          "Empowers rural teachers with basic to intermediate digital skills needed for modern classrooms.",
        targetAudience: "All Subject Teachers",
        durationWeeks: 4,
        mode: "Online",
        language: "English, Hindi, Marathi",
        learningOutcomes: [
          "Operate computers and smartphones for teaching",
          "Use educational apps and tools",
          "Create and share digital content",
        ],
      },
      {
        courseId: "RE103",
        title: "Multilingual Education Strategies",
        description:
          "Training to teach in linguistically diverse rural classrooms.",
        targetAudience: "Language and Primary Teachers",
        durationWeeks: 5,
        mode: "Offline",
        language: "Multilingual",
        learningOutcomes: [
          "Develop multilingual lesson plans",
          "Facilitate language learning using community resources",
          "Bridge mother tongue and curriculum language",
        ],
      },
      {
        courseId: "RE104",
        title: "Child Psychology and Inclusive Education",
        description:
          "Understand child behavior and inclusive strategies for differently-abled students.",
        targetAudience: "All Teachers, Special Educators",
        durationWeeks: 8,
        mode: "Blended",
        language: "English, Hindi",
        learningOutcomes: [
          "Identify learning difficulties",
          "Provide inclusive learning support",
          "Promote student well-being",
        ],
      },
    ],
  };

  const filteredCourses = data.ruralEducationCourses.filter(
    (course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCourseClick = (course) => {
    setSelectedCourse(course);
  };

  const handleBackClick = () => {
    setSelectedCourse(null);
  };

  const getBadgeColor = (mode) => {
    switch (mode) {
      case "Online":
        return "bg-blue-100 text-blue-800";
      case "Offline":
        return "bg-green-100 text-green-800";
      case "Blended":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-indigo-100 text-indigo-800";
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Rural Education Teacher Training
        </h1>
        <p className="text-gray-600 mt-2">
          Specialized courses for teachers working in rural education settings
        </p>
      </div>

      {!selectedCourse ? (
        <>
          <div className="mb-6 relative">
            <div className="flex items-center border border-gray-300 rounded-lg bg-white">
              <div className="px-3 py-2 text-gray-500">
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder="Search for courses..."
                className="px-2 py-2 w-full outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCourses.map((course) => (
              <div
                key={course.courseId}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => handleCourseClick(course)}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <h2 className="text-xl font-semibold text-gray-800 mb-2">
                      {course.title}
                    </h2>
                    <span className="text-sm font-medium text-gray-500">
                      {course.courseId}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{course.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(
                        course.mode
                      )}`}
                    >
                      {course.mode}
                    </span>
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                      {course.durationWeeks} weeks
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    <p>
                      <span className="font-medium">For:</span>{" "}
                      {course.targetAudience}
                    </p>
                    <p>
                      <span className="font-medium">Languages:</span>{" "}
                      {course.language}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-10">
              <p className="text-gray-600">
                No courses found matching your search criteria.
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6">
          <button
            onClick={handleBackClick}
            className="mb-6 flex items-center text-blue-600 hover:text-blue-800"
          >
            ← Back to all courses
          </button>

          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              {selectedCourse.title}
            </h2>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(
                selectedCourse.mode
              )}`}
            >
              {selectedCourse.mode}
            </span>
          </div>

          <p className="text-gray-600 mb-6 text-lg">
            {selectedCourse.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-700">
                Course Details
              </h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="mb-2">
                  <span className="font-medium">Course ID:</span>{" "}
                  {selectedCourse.courseId}
                </p>
                <p className="mb-2">
                  <span className="font-medium">Duration:</span>{" "}
                  {selectedCourse.durationWeeks} weeks
                </p>
                <p className="mb-2">
                  <span className="font-medium">Mode:</span>{" "}
                  {selectedCourse.mode}
                </p>
                <p className="mb-2">
                  <span className="font-medium">Languages:</span>{" "}
                  {selectedCourse.language}
                </p>
                <p>
                  <span className="font-medium">Target Audience:</span>{" "}
                  {selectedCourse.targetAudience}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-700">
                Learning Outcomes
              </h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <ul className="list-disc pl-5 space-y-2">
                  {selectedCourse.learningOutcomes.map((outcome, index) => (
                    <li key={index} className="text-gray-700">
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={() => {
                window.location.href = "/course";
              }}
              className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 mr-4"
            >
              Start Now
            </button>
            <button className="border border-gray-300 text-gray-700 py-2 px-6 rounded-lg hover:bg-gray-100">
              Download Syllabus
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TrainingTeacher;
