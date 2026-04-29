// import success from "../assets/images/successImg.png";

// const stats = [
//   { value: "10x", label: "Increase in productivity" },
//   { value: "300%", label: "Return on investment" },
//   { value: "5k+", label: "Happy customers" },
//   { value: "100+", label: "5-star reviews" },
// ];

// export default function SuccessHistory() {
//   return (
//     <section className="px-6 py-14 bg-white md:px-12 lg:px-20">
//       <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">

//         {/* Left Image */}
//         <div className="flex-1 w-full">
//           <div className="rounded-3xl overflow-hidden w-full h-80 sm:h-96 lg:h-[420px]">
//             <img
//               src={success}
//               alt="Happy customer"
//               className="w-full h-full object-contain object-top"
//             />
//           </div>
//         </div>

//         {/* Right Content */}
//         <div className="flex-1 flex flex-col gap-10 w-full">
//           {/* Label */}
//           <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest w-full">
//             Customer Stories
//           </p>

//           {/* Heading */}
//           <h2 className="text-2xl font-bold text-fuchsia-600 leading-tight md:text-3xl lg:text-4xl w-full">
//             Success History of Our Customer
//           </h2>

//           {/* Subtitle */}
//           <p className="text-fuchsia-500 text-sm leading-relaxed w-full">
//             Emphasise time-saving and use numbers to maximise credibility.
//           </p>

//           {/* Stats Grid */}
//           <div className="grid grid-cols-2 gap-6 mt-2">
//             {stats.map((stat) => (
//               <div key={stat.value} className="flex flex-col gap-1">
//                 <span className="text-3xl font-extrabold text-gray-900 md:text-4xl">
//                   {stat.value}
//                 </span>
//                 <span className="text-xs text-gray-500">{stat.label}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }



import success from "../assets/images/successImg.png";
const stats = [
  { value: "10x", label: "Increase in productivity" },
  { value: "300%", label: "Return on investment" },
  { value: "5k+", label: "Happy customers" },
  { value: "100+", label: "5-star reviews" },
];

export default function SuccessHistory() {
  return (
    <section className="bg-white">
      <div className="section-shell flex flex-col gap-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">

        {/* Left Image */}
        <div className="w-full lg:max-w-[460px] lg:-translate-x-16">
          <div className="rounded-3xl overflow-hidden w-full h-72 sm:h-80 lg:h-[380px]">
            <img
              src={success}
              alt="Happy customer"
              className="w-full h-full object-contain object-top"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="max-w-2xl flex flex-col gap-5 lg:justify-self-end">
          {/* Label */}
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
            Customer Stories
          </p>

          {/* Heading */}
          <h2 className="text-2xl font-bold text-fuchsia-600 leading-tight md:text-3xl lg:text-4xl">
            Success History of
            <br />
            Our Customer
          </h2>

          {/* Subtitle */}
          <p className="text-fuchsia-500 text-sm leading-relaxed">
            Emphasise time-saving and use numbers to maximise credibility.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6 mt-2">
            {stats.map((stat) => (
              <div key={stat.value} className="flex flex-col gap-1">
                <span className="text-3xl font-extrabold text-gray-900 md:text-4xl">
                  {stat.value}
                </span>
                <span className="text-xs text-gray-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
