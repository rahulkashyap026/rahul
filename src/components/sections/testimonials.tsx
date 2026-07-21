// "use client";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import { Star, Quote } from "lucide-react";
// import { testimonialsConfig } from "@/config";
// import { SectionHeading } from "@/components/shared/section-heading";

// export function Testimonials() {
//   return (
//     <section id="testimonials" className="section-padding bg-card/30">
//       <div className="container">
//         <SectionHeading
//           heading={testimonialsConfig.title}
//           title={testimonialsConfig.title}
//           subtitle={testimonialsConfig.subtitle}
//         />

//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//           {testimonialsConfig.testimonials.map((t, i) => (
//             <motion.div
//               key={t.name}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-60px" }}
//               transition={{ duration: 0.5, delay: i * 0.08 }}
//               className="relative flex flex-col rounded-3xl border border-border bg-card p-6 shadow-card"
//             >
//               <Quote className="size-8 text-primary/30" />
//               <p className="mt-4 flex-1 text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>

//               <div className="mt-4 flex gap-0.5">
//                 {Array.from({ length: t.rating }).map((_, idx) => (
//                   <Star key={idx} className="size-4 fill-amber-400 text-amber-400" />
//                 ))}
//               </div>

//               <div className="mt-5 flex items-center gap-3 border-t border-border pt-5">
//                 <div className="relative size-11 overflow-hidden rounded-full">
//                   <Image src={t.image ?? "/images/testimonials/avatar-placeholder.jpg"} alt={t.name} fill className="object-cover" sizes="44px" />
//                 </div>
//                 <div>
//                   <p className="font-semibold">{t.name}</p>
//                   <p className="text-sm text-muted-foreground">{t.title}</p>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }