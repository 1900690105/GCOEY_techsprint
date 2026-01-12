import React, { useState } from "react";
import {
  Star,
  Calendar,
  Clock,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Award,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function Counseling() {
  const [showFullTestimonials, setShowFullTestimonials] = useState(false);
  const [activeTab, setActiveTab] = useState("about");

  const counselorProfile = {
    fullName: "Dr. Aisha Mehra",
    profilePhoto: "/api/placeholder/200/200",
    yearsOfExperience: 8,
    qualifications: [
      "M.A. Clinical Psychology",
      "MPhil Psychology",
      "PhD Psychology",
    ],
    professionalDetails: {
      specialization: [
        "Anxiety",
        "Depression",
        "Trauma",
        "Relationship Counseling",
      ],
      certificationsLicenses: [
        "RCI Licensed",
        "CBT Certified",
        "Trauma-Informed Therapy",
      ],
      sessionTypes: ["Individual", "Couples", "Adolescent", "Online Therapy"],
      consultationTimings: "Mon - Fri, 10AM to 6PM (IST)",
      feePerSession: "₹1500",
      freeFirstConsultation: true,
    },
    contactAndBooking: {
      clinicName: "MindBalance Wellness",
      location: "Mumbai, India",
      onlineBookingLink: "https://yourbookingplatform.com/aisha-mehra",
      contact: {
        whatsapp: "+91-9876543210",
        email: "aisha@mindbalance.com",
      },
      supportAvailability: ["Video", "Voice", "Chat"],
    },
    ratingsAndReviews: {
      averageRating: 4.9,
      testimonials: [
        {
          review:
            "Dr. Mehra helped me overcome anxiety with warmth and professionalism.",
          client: "Client A",
        },
        {
          review: "Truly transformative experience. Highly recommend!",
          client: "Client B",
        },
      ],
      verifiedBadge: true,
    },
    additionalInformation: {
      aboutMe:
        "I am a client-centered therapist who believes in empowering individuals through evidence-based techniques and compassionate guidance. My mission is to create a safe and supportive environment for healing and growth.",
      yearsInPractice: 8,
      clientDemographics: [
        "Children",
        "Teens",
        "Adults",
        "Couples",
        "LGBTQIA+",
      ],
      emergencyServices:
        "Crisis support available via prior appointment. Helpline referrals provided.",
      cancellationPolicy:
        "24-hour notice required for cancellations. No refunds for missed sessions without prior notice.",
    },
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          size={16}
          className={
            i < Math.round(rating)
              ? "text-yellow-500 fill-yellow-500"
              : "text-gray-300"
          }
        />
      );
    }
    return stars;
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <div className="space-y-4">
            <p className="text-gray-700">
              {counselorProfile.additionalInformation.aboutMe}
            </p>
            <div>
              <h4 className="font-semibold text-gray-800">I work with:</h4>
              <div className="flex flex-wrap gap-2 mt-2">
                {counselorProfile.additionalInformation.clientDemographics.map(
                  (demo, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full"
                    >
                      {demo}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        );
      case "specialties":
        return (
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-800">
                Areas of Specialization
              </h4>
              <div className="flex flex-wrap gap-2 mt-2">
                {counselorProfile.professionalDetails.specialization.map(
                  (spec, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm bg-green-100 text-green-800 rounded-full"
                    >
                      {spec}
                    </span>
                  )
                )}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">
                Certifications & Licenses
              </h4>
              <ul className="list-disc pl-5 mt-2">
                {counselorProfile.professionalDetails.certificationsLicenses.map(
                  (cert, index) => (
                    <li key={index} className="text-gray-700">
                      {cert}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        );
      case "sessions":
        return (
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-800">Session Types</h4>
              <div className="flex flex-wrap gap-2 mt-2">
                {counselorProfile.professionalDetails.sessionTypes.map(
                  (type, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm bg-purple-100 text-purple-800 rounded-full"
                    >
                      {type}
                    </span>
                  )
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-gray-600" />
              <span className="text-gray-700">
                {counselorProfile.professionalDetails.consultationTimings}
              </span>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-700">Fee per session</p>
                  <p className="text-xl font-bold text-gray-900">
                    {counselorProfile.professionalDetails.feePerSession}
                  </p>
                </div>
                {counselorProfile.professionalDetails.freeFirstConsultation && (
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    Free first consultation
                  </div>
                )}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">
                Support Available Via
              </h4>
              <div className="flex gap-3 mt-2">
                {counselorProfile.contactAndBooking.supportAvailability.map(
                  (support, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm bg-gray-200 text-gray-800 rounded-full"
                    >
                      {support}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        );
      case "policies":
        return (
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-800">
                Emergency Services
              </h4>
              <p className="text-gray-700 mt-1">
                {counselorProfile.additionalInformation.emergencyServices}
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">
                Cancellation Policy
              </h4>
              <p className="text-gray-700 mt-1">
                {counselorProfile.additionalInformation.cancellationPolicy}
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Header section */}
      <div className="bg-blue-700 text-white p-6">
        <h1 className="text-2xl font-bold">
          Mental Health Professional Profile
        </h1>
      </div>

      {/* Profile section */}
      <div className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left column with photo */}
          <div className="md:w-1/3">
            <div className="mb-4">
              <img
                src={counselorProfile.profilePhoto}
                alt={counselorProfile.fullName}
                className="w-full h-auto rounded-lg shadow-md object-cover"
              />
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex">
                  {renderStars(
                    counselorProfile.ratingsAndReviews.averageRating
                  )}
                </div>
                <span className="text-gray-700 font-medium">
                  {counselorProfile.ratingsAndReviews.averageRating}/5
                </span>
              </div>

              {counselorProfile.ratingsAndReviews.verifiedBadge && (
                <div className="flex items-center gap-1 text-green-600">
                  <Award size={16} />
                  <span className="text-sm font-medium">
                    Verified Professional
                  </span>
                </div>
              )}
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">
                Contact Information
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-gray-500" />
                  <span className="text-gray-700">
                    {counselorProfile.contactAndBooking.clinicName},{" "}
                    {counselorProfile.contactAndBooking.location}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-gray-500" />
                  <span className="text-gray-700">
                    {counselorProfile.contactAndBooking.contact.whatsapp}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-gray-500" />
                  <span className="text-gray-700">
                    {counselorProfile.contactAndBooking.contact.email}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right column with details */}
          <div className="md:w-2/3">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {counselorProfile.fullName}
                </h2>
                <p className="text-gray-600">
                  {counselorProfile.qualifications.join(" • ")}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                <Calendar size={16} />
                <span className="text-sm font-medium">
                  {counselorProfile.yearsOfExperience} Years Experience
                </span>
              </div>
            </div>

            <div className="mb-6">
              <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-md flex items-center justify-center gap-2 transition-colors">
                <Calendar size={18} />
                Book Consultation
              </button>
            </div>

            {/* Tabs */}
            <div className="mb-6">
              <div className="flex border-b">
                {["about", "specialties", "sessions", "policies"].map((tab) => (
                  <button
                    key={tab}
                    className={`px-4 py-2 font-medium capitalize ${
                      activeTab === tab
                        ? "border-b-2 border-blue-600 text-blue-600"
                        : "text-gray-600"
                    }`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="pt-4">{renderTabContent()}</div>
            </div>

            {/* Testimonials */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Client Testimonials
              </h3>
              <div className="space-y-4">
                {counselorProfile.ratingsAndReviews.testimonials
                  .slice(0, showFullTestimonials ? undefined : 1)
                  .map((testimonial, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700 italic">
                        "{testimonial.review}"
                      </p>
                      <p className="text-gray-600 text-sm mt-2">
                        — {testimonial.client}
                      </p>
                    </div>
                  ))}

                {counselorProfile.ratingsAndReviews.testimonials.length > 1 && (
                  <button
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition-colors"
                    onClick={() =>
                      setShowFullTestimonials(!showFullTestimonials)
                    }
                  >
                    {showFullTestimonials ? (
                      <>
                        <ChevronUp size={16} />
                        <span>Show less</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown size={16} />
                        <span>Show more testimonials</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
