import { dummy_testimonials } from "@/data/company-info";
import { Calendar } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  return (
    <section className="md:max-w-6xl w-full mx-auto max-w-[95%] py-16">
      <div className="w-full flex md:flex-row flex-col justify-between  md:gap-24 gap-16">
        <div className="space-y-6 relative md:max-w-sm">
          <button className=" text-primary rounded-full text-sm font-semibold mb-6  transition-colors">
            Testimonials
          </button>
          <h1 className="text-gray-900 font-bold text-4xl leading-normal">
            Experiences Shared by Our Clients
          </h1>
          <p className="leading-relaxed">
            {" "}
            We pride ourselves on delivering exceptional service. Here&apos;s what
            some of our clients have to say about working with Skytrack WestW
            Africa.
          </p>
          <div className="btn-primary">View All</div>
        </div>
        <div className="grid-cat-2 w-full gap-8">
          {dummy_testimonials.slice(0, 2).map((item) => (
            <div
              key={item.id}
              className="rounded-xl h-fit bg-gray-100 p-6 space-y-8"
            >
              <div className="flex items-center gap-2">
                <Calendar size={16} /> <h4 className="text-sm">{item.date}</h4>
              </div>
              <p className="font-medium text-gray-800 leading-relaxed">
                {item.body}
              </p>
              <div className="rounded-xl bg-white px-4 py-2 w-full flex items-center gap-4">
                <Image
                  src={item.userImage}
                  alt={item.name}
                  width={50}
                  height={50}
                  className="rounded-xl"
                />
                <div className="flex flex-col ">
                  <h1 className="font-semibold font-inter text-sm text-gray-900">
                    {item.name}
                  </h1>
                  <p className="text-sm font-normal">{item.jobTitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
