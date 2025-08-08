import { useState } from 'react';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { FaLinkedinIn, FaFacebookF, FaTwitter } from 'react-icons/fa';





export default function Index() {
  const [expandedProcess, setExpandedProcess] = useState<number | null>(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const services = [
    {
      title: "Search engine optimization",
      bg: "bg-gray-200",
      textColor: "text-brand-dark",
      textBg: "bg-brand-green",
      accentBg: "bg-brand-green",
      arrowColor: "text-brand-green",
    },
    {
      title: "Pay-per-click advertising",
      bg: "bg-brand-green",
      textColor: "text-brand-dark",
      textBg: "bg-white",
      accentBg: "bg-white",
      arrowColor: "text-brand-dark",
    },
  ];

  const processes = [
    {
      number: "01",
      title: "Consultation",
      description:
        "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
    },
    {
      number: "02",
      title: "Research and Strategy Development",
      description:
        "We conduct thorough market research and competitor analysis to develop a comprehensive strategy that aligns with your business objectives and target audience.",
    },
  ];

  const testimonials = [
    {
      text: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      author: "John Smith",
      position: "Marketing Director at XYZ Corp",
    },
    {
      text: "Positivus transformed our digital marketing strategy completely. Their expertise in SEO and PPC advertising helped us achieve a 300% increase in qualified leads within just 6 months.",
      author: "Sarah Johnson",
      position: "CEO at ABC Company",
    },
    {
      text: "The analytics and reporting provided by Positivus gave us insights we never had before. Their data-driven approach has been instrumental in our marketing success.",
      author: "Mike Davis",
      position: "VP of Marketing at DEF Industries",
    },
  ];

  // Handlers for testimonial slider
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-4xl lg:text-6xl font-medium text-brand-dark leading-tight">
              Navigating the{" "}
              <span className="text-4xl lg:text-6xl font-medium">
                digital landscape
              </span>
              <br />
              <span className="text-4xl lg:text-6xl font-medium">for success</span>
            </h1>
            <p className="text-lg text-brand-gray max-w-lg">
              Our digital marketing agency helps businesses grow and succeed online
              through a range of services including SEO, PPC, social media marketing,
              and content creation.
            </p>
            <Button
              size="lg"
              className="bg-brand-dark text-white hover:bg-brand-gray px-8 py-4 text-lg rounded-xl"
            >
              Book a consultation
            </Button>
          </div>

          <div className="flex flex-col items-center space-y-1">
            <img src="/logos/logo.png" alt="logo" className="h-60" />
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-16">
          <div className="bg-white px-4 py-5">
            <div className="flex space-x-10">
              <div className="flex flex-wrap justify-start gap-x-14 gap-y-10 ml-4 my-9">
                <div className="flex flex-col items-center space-y-3">
                  <img src="/logos/amazon.png" alt="Amazon logo" className="h-28" />
                </div>

                <div className="flex flex-col items-left space-y-3">
                  <img src="/logos/dribble.png" alt="Dribbble logo" className="h-28" />
                </div>

                <div className="flex flex-col items-center space-y-3">
                  <img src="/logos/hubspot.png" alt="HubSpot logo" className="h-28" />
                </div>

                <div className="flex flex-col items-center space-y-3">
                  <img src="/logos/nation.png" alt="Nation logo" className="h-28" />
                </div>

                <div className="flex flex-col items-center space-y-4">
                  <img src="/logos/netflix.png" alt="Netflix logo" className="h-28" />
                </div>

                <div className="flex flex-col items-center space-y-4">
                  <img src="/logos/zoom.png" alt="Zoom logo" className="h-28" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <section
        id="services"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 py-16"
      >
        <div className="flex flex-col lg:flex-row items-start justify-start gap-4 mb-16 text-left">
          <div className="inline-flex items-center justify-center gap-4 bg-brand-green px-6 py-2 rounded-lg">
            <h2 className="text-3xl lg:text-4xl font-medium text-brand-dark">
              Services
            </h2>
          </div>
          <p className="text-lg text-black max-w-2xl flex items-center justify-center">
            At our digital marketing agency, we offer a range of services to help
            businesses grow and succeed online. These services include:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 font-bold">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`${service.bg} border-2 border-brand-dark rounded-xl p-2 hover:shadow-lg transition-shadow`}
            >
              <CardContent className="p-30">
                <div className="flex items-start justify-between mb-9">
                  <h3
                    className={`text-3xl font-medium ${service.textColor} max-w-xs leading-tight ${service.textBg} px-2 py-0 rounded-lg`}
                  >
                    {service.title}
                  </h3>
                </div>
                <div className="flex flex-col items-end space-y-2 ml-auto -mt-6">
                  {index === 0 && (
                    <img
                      src="/logos/engine.png"
                      alt="Engine"
                      className="h-44 md:h-48"
                    />
                  )}
                  {index === 1 && (
                    <img
                      src="/logos/Pay-per-click.png"
                      alt="Pay-per-click"
                      className="h-48 md:h-52"
                    />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <Button
                    variant="link"
                    className="text-xl font-semibold text-brand-dark p-0 h-auto hover:underline flex items-center gap-4"
                  >
                    <div className="relative w-10 h-10 bg-black rounded-full flex items-center justify-center">
                      <ArrowRight className="w-5 h-5 text-white rotate-[330deg] scale-y-[-1]" />
                    </div>
                    Learn more
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-5 py-16">
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-center justify-start gap-5 mb-16 text-left">
            <h2 className="text-4xl lg:text-4xl font-medium text-brand-black bg-brand-green px-6 py-1 rounded-lg self-start ml-4">
              Our Working Process
            </h2>
            <p className="text-lg text-black max-w-7xl">
              Step-by-Step Guide to Achieving Your Business Goals
            </p>
          </div>
        </section>

        <div className="space-y-8">
          {processes.map((process, index) => {
            const isExpanded = expandedProcess === index;
            const isConsultation = process.title === "Consultation";
            return (
              <div
                key={index}
                className={`rounded-7xl overflow-hidden ${
                  isConsultation
                    ? "bg-brand-green"
                    : "border border-black-200 bg-white"
                }`}
              >
                {!(isConsultation && isExpanded) && (
                  <button
                    className="w-full p-6 lg:p-8 flex items-center justify-between text-left hover:bg-black-50 transition-colors"
                    onClick={() =>
                      setExpandedProcess(isExpanded ? null : index)
                    }
                  >
                    <div className="flex items-center gap-7">
                      <span className="text-4xl lg:text-5xl font-medium text-brand-dark">
                        {process.number}
                      </span>
                      <h3 className="text-xl lg:text-2xl font-medium text-brand-dark">
                        {process.title}
                      </h3>
                    </div>
                    <div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center">
                      {isExpanded ? (
                        <Minus className="w-5 h-5 text-brand-dark" />
                      ) : (
                        <Plus className="w-5 h-5 text-brand-dark" />
                      )}
                    </div>
                  </button>
                )}
                {isExpanded && (
                  <div className="px-6 lg:px-8 pb-6 lg:pb-8">
                    <div className="pt-6 space-y-3">
                      <p className="text-brand-gray text-lg leading-relaxed max-w-4xl">
                        {process.description}
                      </p>
                      {isConsultation && (
                        <div className="flex items-center justify-between mt-4">
                          <h2 className="text-2xl lg:text-2xl font-medium text-brand-black bg-brand-green px-2 py-1 rounded-lg inline-block">
                            {process.number} {process.title}
                          </h2>
                          <div
                            className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer"
                            onClick={() => setExpandedProcess(null)}
                          >
                            <span className="text-lg font-bold text-gray-800">
                              −
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row items-start justify-start gap-4 mb-10 text-left">
          <div className="inline-flex items-center bg-brand-green px-4 py-1 rounded-lg">
            <h2 className="text-3xl lg:text-4xl font-medium text-brand-dark">
              Testimonials
            </h2>
          </div>
          <p className="text-lg text-brand-gray max-w-2xl">
            Hear from Our Satisfied Clients: Read Our Testimonials to Learn More
            about Our Digital Marketing Services
          </p>
        </div>

        {}
       
      </section>

     <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-black rounded-3xl relative text-white overflow-hidden">
  <div className="w-full flex justify-center">
    {}
    <div className="flex justify-center items-start space-x-8 w-[160%] -mx-[30%]">
      {[currentTestimonial - 1, currentTestimonial, currentTestimonial + 1].map(
        (idx, i) => {
          const testimonialIndex = (idx + testimonials.length) % testimonials.length;
          const widthClass = i === 1 
            ? "w-full max-w-[900px]"       
            : "w-full max-w-[900px] opacity-90 scale-90"; 

          return (
            <div
              key={testimonialIndex}
              className={`${widthClass} flex flex-col items-center relative transition-all duration-500`}
            >
              <blockquote
                className="bg-black border-2 border-lime-400 rounded-sm p-8 mb-6 text-white text-base leading-relaxed relative"
              >
                “{testimonials[testimonialIndex].text}”
                <svg
                  className="absolute -bottom-5 left-12"
                  width="40"
                  height="23"
                  viewBox="0 0 30 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 0 L15 20 L30 0 H0 Z"
                    fill="transparent"
                    stroke="#84cc16"
                    strokeWidth="2"
                  />
                </svg>
              </blockquote>

              <footer className="text-center">
                <p className="text-lime-400 font-semibold text-lg">
                  {testimonials[testimonialIndex].author}
                </p>
                <p className="text-xs text-gray-400">
                  {testimonials[testimonialIndex].position}
                </p>
              </footer>
            </div>
          );
        }
      )}
    </div>
  </div>

  {/* Navigation */}
  <div className="flex justify-center items-center space-x-6 mt-8">
    <button
      aria-label="Previous testimonial"
      onClick={prevTestimonial}
      className="bg-gray-900 bg-opacity-50 hover:bg-opacity-75 rounded-full p-3"
    >
      <svg
        className="w-7 h-7 text-lime-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="15 18 9 12 15 6" />
      </svg>
    </button>

    <div className="flex space-x-3">
      {testimonials.map((_, idx) => (
        <button
          key={idx}
          onClick={() => setCurrentTestimonial(idx)}
          className={`w-4 h-4 rounded-full ${
            idx === currentTestimonial ? "bg-lime-400" : "bg-gray-600"
          }`}
          aria-label={`Go to testimonial ${idx + 1}`}
        />
      ))}
    </div>

    <button
      aria-label="Next testimonial"
      onClick={nextTestimonial}
      className="bg-gray-600 bg-opacity-50 hover:bg-opacity-75 rounded-full p-3"
    >
      <svg
        className="w-7 h-7 text-lime-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </button>
  </div>
</section>


      {/* Footer */}
     <footer className="bg-gray-900 text-white px-5 py-9 mt-12 max-w-7xl mx-auto rounded-lg">
      <div className="bg-gray-800 rounded-lg p-8">
        {/* Top section */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-6 sm:gap-0">
          <div className="text-2xl font-bold text-white">Positivus</div>

          <div className="flex space-x-6 text-sm text-gray-300 flex-wrap justify-center sm:justify-start">
            <a href="#" className="underline">About us</a>
            <a href="#" className="underline">Services</a>
            <a href="#" className="underline">Use Cases</a>
            <a href="#" className="underline">Pricing</a>
            <a href="#" className="underline">Blog</a>
          </div>

          <div className="flex space-x-4">
            <a href="#" className="text-white hover:text-lime-400"><FaLinkedinIn /></a>
            <a href="#" className="text-white hover:text-lime-400"><FaFacebookF /></a>
            <a href="#" className="text-white hover:text-lime-400"><FaTwitter /></a>
          </div>
        </div>

        {/* Middle section */}
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <span className="bg-lime-400 text-gray-900 font-semibold px-3 py-1 rounded-md text-sm">
              Contact us:
            </span>
            <div className="mt-4 space-y-2 text-gray-300">
              <p>
                Email:{" "}
                <a href="mailto:info@positivus.com" className="underline">
                  info@positivus.com
                </a>
              </p>
              <p>Phone: 555-567-8901</p>
              <p>
                Address: <br />
                1234 Main St <br />
                Moonstone City, Stardust State
              </p>
            </div>
          </div>

          <div className="p-6 rounded-lg bg-gray-700 max-w-md mx-auto">
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 px-4 py-2 rounded-md border border-gray-600 bg-gray-700 text-white placeholder-gray-400"
              />
              <button
                type="submit"
                className="bg-lime-400 hover:bg-lime-500 text-gray-900 font-bold px-6 py-2 rounded-md"
              >
                Subscribe to news
              </button>
            </form>
          </div>
        </div>

        {}
        <div className="max-w-md mx-auto bg-gray-800 rounded-md border-t border-gray-600 mt-8 pt-4 pb-4 text-sm text-gray-300 flex flex-col sm:flex-row sm:gap-6 justify-center items-center">
          <p>© 2023 Positivus. All Rights Reserved.</p>
          <a href="#" className="mt-1 sm:mt-0 underline">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
    </div>
  );
}