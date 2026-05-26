import { useState } from "react";
import axios from "axios"; // <-- YEH LINE ADD KARNI HAI
import AnimatedButton from "../components/AnimatedButton";
import check from "../assets/check.png";

export default function ContactModal({ close }) {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle Input karega ki text likha hai ki nahi check karega  
  const handleChange = (e) => {
    setFormData({
      ...formData, //purana data copy karo 
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
      // console.log("Submit button click ho gaya hai! Data:", formData);
       setLoading(true);
    try {
      const response = await axios.post(
        "https://portfolio-pay0.onrender.com/api/Sortfolio",
        formData
      );
      
      setSuccess(true); // Show Success Popup
      
      setFormData({  // Reset Form
        name: "",
        email: "",
        message: "",
      });
      
      // Yahan par jo 'pup' likha tha, usko hata diya gaya hai
      
    } catch (error) {
      console.log("Error saving data:", error);
      setError("Something went wrong. Please try again.");
      // Agar backend se error aaye toh aap alert bhi laga sakte hain:
      // alert("Something went wrong!");
    }finally {
    setLoading(false); // ← Stop loading always
  }
  };

  return (
    <>
      {/* Contact Modal */}
      <div className="fixed inset-0 bg-black/50 flex justify-center overflow-y-auto items-center z-40">
        <div className="mt-14 flex justify-center">
          <div className="bg-gradient-to-b from-black/50 via-blue-500 to-black border-2 border-white rounded-2xl p-6 w-[90%] max-w-xl font-mono shadow-2xl">

            {/* Heading */}
            <h2 className="text-3xl text-white font-bold text-center mb-6">
              Contact Me
            </h2>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-3 text-black bg-slate-300 rounded-xl border-2 border-white outline-none focus:border-blue-500"
              />

              {/* Email */}
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 text-black bg-slate-300 rounded-xl border-2 border-white outline-none focus:border-blue-500"
              />

              {/* Message */}
              <textarea
                name="message"
                placeholder="Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full p-3 text-black bg-slate-300 rounded-xl border-2 border-white outline-none focus:border-blue-500"
              />

              {/* Buttons */}
              <div className="flex flex-col sm:mt-12 sm:flex-row justify-between gap-4 w-full mt-4">
                {/* Submit Button */}
               
                 <button
  type="submit"
  disabled={loading}
  className="w-full sm:w-1/2 bg-indigo-500 text-white px-2 py-2 text-xl sm:text-2xl rounded-full border-2 border-blue-300 font-semibold hover:bg-blue-500 transition-colors duration-300"
>
  {loading ? "Sending..." : "Submit"}
</button>




                {/* Close Button */}
                <button
                  type="button"
                  onClick={close}
                  className="w-full sm:w-1/2 bg-red-600 text-white px-2 py-2 text-xl sm:text-2xl rounded-full border-2 border-red-300 font-semibold hover:bg-red-700 transition-colors duration-300"
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Success Popup */}
      {success && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-xl border-y-4 border-indigo-500 text-center w-[90%] max-w-sm">
            <h2 className="text-2xl font-bold text-green-600 mb-4">
              Successfully Submitted
            </h2>
            <div className="flex justify-center">
              <img src={check} className="w-[48px] mt-2" alt="Success Check" />
            </div>

            <p className="text-gray-600 mb-6">
              Your message has been sent successfully.
            </p>

            <button
              onClick={() => {
                setSuccess(false);
                close(); // Close Contact Modal
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}