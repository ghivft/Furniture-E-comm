import { FiArrowRight } from "react-icons/fi";
import { TbDiamond } from "react-icons/tb";
import { MdOutlineStyle } from "react-icons/md";
import ellipse from "../assets/images/Ellipse 10.png";
import line from "../assets/images/curves.png";
import fashionImage from "../assets/images/fashion-hero.png";

export default function FashionTrends() {
  return (
    <section className="bg-slate-100">
      <div className="section-shell flex flex-col gap-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">

        {/* Left Content */}
        <div className="max-w-xl flex flex-col gap-5">

          {/* Violet accent square */}
          
          <img src={ellipse} alt="" className="w-6 h-6 object-contain"/>

          {/* Heading */}
          <h2 className="text-2xl font-bold text-gray-900 leading-tight md:text-3xl lg:text-4xl">
            Enjoy Our Latest Fashion{" "}
            <span className="relative inline-block">
              Trends
              <img src={line} alt="" className="absolute -top-5 left-0 ml-18 w-full"/>
            </span><br/>
            and Style
          </h2>

          {/* Subtitle */}
          <p className="text-gray-500 text-sm leading-relaxed max-w-sm md:text-base">
            Ship our curated collection of fashion items and stay ahead of the
            fashion game
          </p>

          {/* Two Feature Columns */}
          <div className="grid grid-cols-2 gap-6 mt-2">
            {/* Quality */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <TbDiamond size={18} className="text-violet-500" />
                <span className="text-sm font-bold text-gray-900">Quality</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Our fashion items are crafted with the highest materials and
                attention to details
              </p>
            </div>

            {/* Style */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <MdOutlineStyle size={18} className="text-violet-500" />
                <span className="text-sm font-bold text-gray-900">Style</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Express you unique style with our wide range of trendy items
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <button className="flex items-center gap-2 bg-gray-900 text-white text-sm font-semibold px-6 py-3 w-fit hover:bg-violet-700 transition-all duration-300 group mt-2">
            Explore
            <FiArrowRight
              size={15}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>

        {/* Right Image */}
        <div className="w-full lg:justify-self-end lg:max-w-[520px] lg:translate-x-16">
          <div className="rounded-3xl overflow-hidden w-full h-72 sm:h-80 lg:h-[420px]">
            <img
              src={fashionImage}
              alt="Man sitting on sofa with fashion style"
              className="w-full h-full object-contain object-top"
            />
          </div>
        </div>

      </div>
    </section>
  );
}


