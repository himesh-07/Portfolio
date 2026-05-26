export default function Skills() {



return(

<section
  id="contact"
  className="bg-gradient-to-b from-black via-blue-950 to-black text-white pt-26 pb-36 px-6 "
>
  <div className="max-w-3xl mx-auto  ">

    {/* Heading */}
    <div className="text-center mb-14">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono">
        Contact <span className="text-blue-500">Me</span>
      </h2>

      <p className="text-gray-400 mt-4">
        Feel free to send me a message anytime.
      </p>
    </div>

    {/* Form */}
    <form className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 shadow-[0_0_40px_rgba(59,130,246,0.2)] space-y-6 pb-8">

      {/* Name */}
      <div>
        <label className="block mb-2 text-white font-semibold">
          Name
        </label>

        <input
          type="text"
          placeholder="Enter your name"
          className="
            w-full
            p-4
            rounded-2xl
            bg-black
            border
            border-white
            text-white
            outline-none
           
            transition
            duration-300
          "
        />
      </div>

      
      <div>
        <label className="block mb-2 text-white font-semibold">
          Email
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          className="
            w-full
            p-4
            rounded-2xl
            bg-black
            border
             border-white
            text-white
            outline-none
           
            transition
            duration-300
          "
        />
      </div>

      
      <div>
        <label className="block mb-2 text-white font-semibold">
          Message
        </label>

        <textarea
          rows="6"
          placeholder="Write your message..."
          className="
            w-full
            p-4
            rounded-2xl
            bg-black
            border
             border-white
            text-white
            outline-none
           
            transition
            duration-300
            resize-none
          "
        ></textarea>
      </div>

    
      <button
        type="submit"
        className="
          w-full
          bg-blue-600
          hover:bg-blue-700
          py-4
          rounded-2xl
          text-white
          font-bold
          text-lg
          transition
          duration-300
          shadow-[0_0_25px_rgba(59,130,246,0.5)]
          hover:shadow-[0_0_45px_rgba(59,130,246,0.9)]
        "
      >
        Send Message
      </button>
      
     </form>
  
 
  </div>


</section>
)
}