import React from "react";
import { useForm } from "react-hook-form";
import { Mail, Phone, MapPin, Send, Clock3 } from "lucide-react";
import toast from "react-hot-toast";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Address",
    value: "info@milinddaraniya.com",
  },
  {
    icon: Phone,
    title: "Phone Number",
    value: "+91 84698 14737",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Ahmedabad, Gujarat, India",
  },
  {
    icon: Clock3,
    title: "Working Hours",
    value: "Mon - Sat : 9 AM - 7 PM",
  },
];

const Contact = () => {
  const { register, handleSubmit, reset } = useForm();

  const onContactSubmit = async (data) => {
    try {
      localStorage.setItem("contactData", JSON.stringify(data));
      reset();
      toast.success("Message sent successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="bg-slate-50">
      <section className="max-w-screen-xl mx-auto px-4 py-14">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            Contact Us
          </span>

          <h1 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900">
            Get In Touch With Us
          </h1>

          <p className="mt-5 text-slate-600 leading-7">
            Have questions, suggestions, or feedback? Feel free to contact us.
            We would love to hear from you and help you with your country
            explorer experience.
          </p>
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-4 pb-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">Send Message</h2>

            <form
              className="mt-6 space-y-5"
              onSubmit={handleSubmit(onContactSubmit)}
            >
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>

                <input
                  name="full_name"
                  required
                  type="text"
                  placeholder="Enter your full name"
                  {...register("full_name")}
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address
                </label>

                <input
                  name="email"
                  required
                  type="email"
                  {...register("email")}
                  placeholder="Enter your email address"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Subject
                </label>

                <input
                  name="subject"
                  required
                  type="text"
                  {...register("subject")}
                  placeholder="Enter subject"
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  required
                  rows="5"
                  {...register("message")}
                  placeholder="Write your message..."
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 cursor-pointer"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>

          <div className="space-y-6">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
                      <Icon size={26} />
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-slate-600">{item.value}</p>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold">Need Help?</h3>

              <p className="mt-4 text-slate-300 leading-7">
                We are here to assist you with country information, API
                integration, and frontend projects using React JS and
                Tailwind CSS.
              </p>

              <button className="mt-6 bg-white text-slate-900 px-6 py-3 rounded-2xl font-semibold hover:bg-slate-100 transition">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
