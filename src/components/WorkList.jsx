// "use client";

// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import Link from 'next/link';
// import Image from 'next/image';

// export default function WorkList({ initialData = [] }) {
//   const imageState = useState(
//     initialData[0]?.metadata?.gallery?.[0]?.image?.url || ''
//   );
//   const image = imageState[0];
//   const setImage = imageState[1];

//   const container = {
//     hidden: { opacity: 1, scale: 0 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: {
//         delayChildren: 0.1,
//         staggerChildren: 0.15,
//       },
//     },
//   };

//   const item = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//     },
//   };

//   return (
//     <div data-scroll-section>
//       <div className="container container__padding-block">
//         <motion.h1
//           className="projects-heading"
//           initial={{ opacity: 0, scale: 0.5 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{
//             duration: 1,
//             ease: 'anticipate',
//           }}
//         >Making digital solutions

//         </motion.h1>
//               <motion.div
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 1, ease: "anticipate" }}
//             className="side-by-side__content"
//             variants={item}
//           >
//             <p className="side-by-side__paragraph ">
//               Check out a variety of projects that show off my skills in web
//               development, UI/UX design, and making custom digital solutions.
//               From websites for big companies to new businesses, each project
//               shows how much I care about making experiences that are responsive
//               and easy to use that help businesses grow.
//             </p>
//             <p className="side-by-side__paragraph">
//               This portfolio shows that I can deliver high-quality solutions
//               that are tailored to the needs of my clients, whether you want to
//               be inspired or work together.
//             </p>
//           </motion.div>

//         <div className="project-container">


//           {initialData.length === 0 ? (
//   <p>Something went wrong... Please try again later</p>
// ) : (
//   <motion.div
//     className="project-cards-grid"
//     variants={container}
//     initial="hidden"
//     animate="visible"
//     style={{
//       display: "grid",
//       gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
//       gap: "2rem",
//       marginTop: "2.5rem",
//     }}
//   >
//     {initialData.map((project, index) => {
//       const coverImage = project.metadata?.gallery?.[0]?.image?.url;
//       const description = project.metadata?.description;

//       return (
//         <motion.div
//           key={project.id ?? project.slug}
//           variants={item}
//           className="project-card"
//           style={{
//             display: "flex",
//             flexDirection: "column",
//             borderRadius: "12px",
//             background: "#131313",
//             boxShadow: "0 4px 32px 0 rgb(0 0 0 / 6%)",
//             overflow: "hidden",
//             minHeight: 420,
//             border: "1px solid #222",
//           }}
//         >
//           {coverImage && (
//             <div
//               style={{
//                 position: "relative",
//                 width: "100%",
//                 height: "180px",
//                 overflow: "hidden",
//               }}
//             >
//               <Image
//                 src={coverImage}
//                 alt={project.title}
//                 fill
//                 sizes="(max-width: 768px) 100vw, 387px"
//                 style={{ objectFit: "cover" }}
//                 priority={index < 3}
//               />
//             </div>
//           )}

//           <div
//             style={{
//               padding: "1.5rem",
//               flexGrow: 1,
//               display: "flex",
//               flexDirection: "column",
//             }}
//           >
//             <h2
//               className="project-card-title"
//               style={{
//                 fontSize: "1.4rem",
//                 fontWeight: 600,
//                 margin: "0 0 1rem 0",
//               }}
//             >
//               {project.title}
//             </h2>

//             <p
//               className="project-card-desc"
//               style={{
//                 color: "#bbb",
//                 fontSize: "1rem",
//                 flexGrow: 1,
//                 marginBottom: "1.5rem",
//               }}
//             >
//               {description
//                 ? description.length > 100
//                   ? `${description.slice(0, 100)}...`
//                   : description
//                 : "No description available."}
//             </p>

//             <Link
//               title={`Know more about ${project.title}`}
//               href={`/portfolio/${project.slug}`}
//               className="btn btn--secondary"
//               style={{
//                 alignSelf: "flex-start",
//                 lineHeight: "1.6",
//               }}
//             >
//               View Project &rarr;
//             </Link>
//           </div>
//         </motion.div>
//       );
//     })}
//   </motion.div>
// )}

//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const PAGE_SIZE = 6;

const container = {
  hidden: { opacity: 1, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  visible: (positionInBatch) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.1 + positionInBatch * 0.15,
    },
  }),
};

export default function WorkList({ initialData = [] }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleProjects = initialData.slice(0, visibleCount);
  const remainingCount = initialData.length - visibleCount;

  return (
    <div data-scroll-section>
      <div className="container container__padding-block">
        <motion.h1
          className="projects-heading"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            ease: "anticipate",
          }}
        >
          Making digital solutions
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "anticipate" }}
          className="side-by-side__content"
        >
          <p className="side-by-side__paragraph">
            Check out a variety of projects that show off my skills in web
            development, UI/UX design, and making custom digital solutions. From
            websites for big companies to new businesses, each project shows how
            much I care about making experiences that are responsive and easy to
            use that help businesses grow.
          </p>
          <p className="side-by-side__paragraph">
            This portfolio shows that I can deliver high-quality solutions that
            are tailored to the needs of my clients, whether you want to be
            inspired or work together.
          </p>
        </motion.div>

        <div className="project-container">
          {initialData.length === 0 ? (
            <p>Something went wrong... Please try again later</p>
          ) : (
            <>
              <motion.div
                className="project-cards-grid"
                variants={container}
                initial="hidden"
                animate="visible"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                  gap: "2rem",
                  marginTop: "2.5rem",
                }}
              >
                {visibleProjects.map((project, index) => {
                  const coverImage = project.metadata?.gallery?.[0]?.image?.url;
                  const description = project.metadata?.description;

                  return (
                    <motion.div
                      key={project.id ?? project.slug}
                      custom={index % PAGE_SIZE}
                      variants={item}
                      initial="hidden"
                      animate="visible"
                      className="project-card"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        borderRadius: "12px",
                        background: "#131313",
                        boxShadow: "0 4px 32px 0 rgb(0 0 0 / 6%)",
                        overflow: "hidden",
                        minHeight: 420,
                        border: "1px solid #222",
                      }}
                    >
                      {coverImage && (
                        <div
                          style={{
                            position: "relative",
                            width: "100%",
                            height: "180px",
                            overflow: "hidden",
                          }}
                        >
                          <Image
                            src={coverImage}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 387px"
                            style={{ objectFit: "cover" }}
                            priority={index < 3}
                          />
                        </div>
                      )}

                      <div
                        style={{
                          padding: "1.5rem",
                          flexGrow: 1,
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <h2
                          className="project-card-title"
                          style={{
                            fontSize: "1.4rem",
                            fontWeight: 600,
                            margin: "0 0 1rem 0",
                          }}
                        >
                          {project.title}
                        </h2>

                        <p
                          className="project-card-desc"
                          style={{
                            color: "#bbb",
                            fontSize: "1rem",
                            flexGrow: 1,
                            marginBottom: "1.5rem",
                          }}
                        >
                          {description
                            ? description.length > 100
                              ? `${description.slice(0, 100)}...`
                              : description
                            : "No description available."}
                        </p>

                        <Link
                          title={`Know more about ${project.title}`}
                          href={`/portfolio/${project.slug}`}
                          className="btn btn--secondary"
                          style={{
                            alignSelf: "flex-start",
                            lineHeight: "1.6",
                          }}
                        >
                          View Project &rarr;
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {remainingCount > 0 && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "2.5rem",
                  }}
                >
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load More ({remainingCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
