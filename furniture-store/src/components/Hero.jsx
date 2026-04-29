import { FiArrowRight } from "react-icons/fi";
import sofa from "../assets/images/sofa.png";
import hero2 from "../assets/images/hero2.png"
import chair from "../assets/images/chair.png"
import brush from "../assets/images/brush.png";


// Placeholder furniture images using picsum with furniture-like seeds
const productImages = [
  {
    id: 1,
    src: sofa,
    alt: "Modern sofa with orange cushion",
    badge: "New",
    className: "row-span-1",
  },
  {
    id: 2,
    src: hero2,
    alt: "Minimalist lounge chair",
    badge: "New",
    className: "row-span-1",
  },
  {
    id: 3,
    src: chair,
    alt: "Living room sofa with pillows",
    badge: "New",
    className: "col-span-2 row-span-1",
  },
];

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-200 via-purple-100 to-pink-200 pt-8">
      <div className="page-shell flex min-h-[calc(100vh-64px)] flex-col justify-center gap-10 pt-24 pb-14 md:grid md:grid-cols-[minmax(300px,420px)_minmax(400px,540px)] md:items-center md:justify-between lg:min-h-[760px] lg:gap-8 lg:pt-20">
        {/* Left Content */}
        <div className="flex max-w-[460px] flex-col gap-6 md:min-h-[420px] md:-translate-y-5 md:justify-center">
          <div className="flex flex-col gap-4">
            <h1 className="text-[2rem] font-bold text-gray-900 leading-[1.08] tracking-tight sm:text-[2.25rem] md:text-[2.8rem] lg:text-[3.35rem]">
              <span className="sm:whitespace-nowrap">Discover the Latest</span>
              <br />
              <span className="relative inline-block">
                Furniture
                <img src={brush} alt="" className="absolute -bottom-3 left-0 w-[78%]" />
              </span>{" "}
              Trends
            </h1>

            <p className="mt-3 max-w-[340px] text-[15px] font-semibold leading-7 text-gray-700 sm:mt-4 sm:text-base sm:leading-8">
              Shop the Latest Fashion Items and Stay
              <br />
              ahead of the style game
            </p>
          </div>

          <button className="mt-7 flex w-fit items-center gap-2 bg-gray-900 px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-violet-700 group md:mt-20">
            Explore More
            <FiArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>

        {/* Right Image Grid */}
        <div className="w-full md:max-w-[540px] md:justify-self-end md:-ml-6 lg:-ml-10">
          <div className="grid h-[320px] grid-cols-2 grid-rows-2 gap-6 md:h-[500px]">
            <div className="relative overflow-hidden rounded-[22px] bg-[#e7c0a0]">
              <img
                src={productImages[0].src}
                alt={productImages[0].alt}
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute top-2 left-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-gray-800 shadow-sm">
                New
              </span>
            </div>

            <div className="relative overflow-hidden rounded-[22px] bg-[#ebe7df]">
              <img
                src={productImages[1].src}
                alt={productImages[1].alt}
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute top-2 left-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-gray-800 shadow-sm">
                New
              </span>
            </div>

            <div className="relative col-span-2 overflow-hidden rounded-[22px] bg-[#3f3440]">
              <img
                src={productImages[2].src}
                alt={productImages[2].alt}
                className="h-full w-full object-cover object-center"
              />
              <span className="absolute top-2 left-2 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-gray-800 shadow-sm">
                New
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}





// import { FiArrowRight } from "react-icons/fi";
// import sofa from "../assets/images/sofa.png";
// import hero2 from "../assets/images/hero2.png";
// import chair from "../assets/images/chair.png";

// const productImages = [
//   { id: 1, src: sofa, alt: "Modern sofa with orange cushion" },
//   { id: 2, src: hero2, alt: "Minimalist lounge chair" },
//   { id: 3, src: chair, alt: "Living room sofa with pillows" },
// ];

// export default function Hero() {
//   return (
//     <section className="bg-gradient-to-br from-slate-100 via-purple-50 to-pink-100 px-4 pt-10 pb-16 flex flex-col md:flex-row items-center gap-10 md:px-8 lg:px-12 lg:gap-16">

//       {/* Left Content */}
//       <div className="flex-1 flex flex-col gap-5 max-w-md">
//         <h1 className="text-4xl font-bold text-gray-900 leading-tight tracking-tight md:text-5xl">
//           Discover the Latest{" "}
//           <span className="relative">
//             Furniture Trends
//             <span className="absolute left-0 -bottom-1 w-24 h-1 bg-violet-500 rounded-full"></span>
//           </span>
//         </h1>

//         <p className="text-gray-500 text-sm leading-relaxed md:text-base">
//           Shop the Latest Fashion Items and Stay ahead of the style game
//         </p>

//         <button className="flex items-center gap-2 mt-7 bg-gray-900 text-white text-sm font-semibold px-5 py-3 rounded-full w-fit hover:bg-violet-700 transition-all duration-300 group">
//           Explore More
//           <FiArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
//         </button>
//       </div>

//       {/* Right Image Grid */}
//       <div className="flex-1 w-full flex flex-col gap-3 min-w-0">

//         {/* Top Row */}
//         <div className="flex gap-3">
//           {/* Image 1 */}
//           <div className="relative flex-1 min-w-0 rounded-2xl overflow-hidden bg-gray-100" style={{ height: "300px" }}>
//             <img
//               src={productImages[0].src}
//               alt={productImages[0].alt}
//               style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
//             />
//             <span className="absolute top-2 left-2 bg-white text-gray-800 text-xs font-semibold px-2 py-0.5 rounded-full shadow">
//               New
//             </span>
//           </div>

//           {/* Image 2 */}
//           <div className="relative flex-1 min-w-0 rounded-2xl overflow-hidden bg-gray-100" style={{ height: "300px" }}>
//             <img
//               src={productImages[1].src}
//               alt={productImages[1].alt}
//               style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
//             />
//             <span className="absolute top-2 left-2 bg-white text-gray-800 text-xs font-semibold px-2 py-0.5 rounded-full shadow">
//               New
//             </span>
//           </div>
//         </div>

//         {/* Bottom Row */}
//         <div className="relative w-full rounded-2xl overflow-hidden bg-gray-100" style={{ height: "300px" }}>
//           <img
//             src={productImages[2].src}
//             alt={productImages[2].alt}
//             style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
//           />
//           <span className="absolute top-2 left-2 bg-white text-gray-800 text-xs font-semibold px-2 py-0.5 rounded-full shadow">
//             New
//           </span>
//         </div>

//       </div>
//     </section>
//   );
// }
