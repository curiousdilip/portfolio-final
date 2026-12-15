
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function ProjectDetail({ data }) {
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
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  if (!data) return null;

  const gallery = data.metadata?.gallery || [];
  const technologies = data.metadata?.technologies || [];

  const projectLink =
    typeof data.metadata?.link === "string"
      ? data.metadata.link.trim()
      : "";

  return (
    <div data-scroll-section>
      <div className="container container__padding-block">

        <motion.header
          className="p__header"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            ease: "anticipate",
          }}
        >
          <h1 className="p__header-title">
            {projectLink ? (
              <a
                href={projectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p__header-title-link"
              >
                {data.title}
              </a>
            ) : (
              data.title
            )}
          </h1>
        </motion.header>

        <div className="p-content">
          <div className="p-content__description">
            <motion.p
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                ease: "anticipate",
              }}
            >
              {data.metadata?.description}
            </motion.p>

            <motion.div
              className="p-content__description-info"
              variants={container}
              initial="hidden"
              animate="visible"
            >
                {data.metadata?.job_role && (
                <motion.p
                  className="p-content__description-info__job-role"
                  variants={item}
                >
                  <span className="font-weight--semi-bold">
                    Job Role:
                  </span>{" "}
                  {data.metadata.job_role}
                  
                </motion.p>
                
              )}

              
              {data.metadata?.client && (
                <motion.p
                  className="p-content__description-info__job-role"
                  variants={item}
                >
                  <span className="font-weight--semi-bold">
                    Client:
                  </span>{" "}
                  {data.metadata.client}
                  
                </motion.p>
                
              )}

             

      

              {data.metadata?.language && (
                <motion.p
                  className="p-content__description-info__language"
                  variants={item}
                >
                  <span className="font-weight--semi-bold">
                    Language:
                  </span>{" "}
                  {data.metadata.language}
                </motion.p>
              )}

              {data.metadata?.year && (
                <motion.p
                  className="p-content__description-info__year"
                  variants={item}
                >
                  <span className="font-weight--semi-bold">
                    Year:
                  </span>{" "}
                  {data.metadata.year}
                </motion.p>
              )}

               
                <motion.p
                  className="p-content__description-info__year"
                  variants={item}
                >
                  <span className="font-weight--semi-bold">
                    Website Link:
                  </span>{" "}
                  {data.metadata?.link ? (
                    <Link
                      href={data.metadata.link}
                      target="_blank"
                      style={{ textDecoration: "underline" }}
                      rel="noopener noreferrer nofollow"
                      title="Visit the website"
                    >
                      See Live
                    </Link>

                  ) : (
                    <span>Not Available</span>
                  )}
                </motion.p>
             

              
            </motion.div>
            
          </div>

          {technologies.length > 0 && (
            <motion.div
              className="p-content__technologies"
              variants={container}
              initial="hidden"
              animate="visible"
            >
              {technologies.map(({ technology }, index) => (
                <motion.p
                  key={index}
                  className="p-content__technologies-tech"
                  variants={item}
                >
                  {technology}
                </motion.p>
              ))}
            </motion.div>
          )}
        </div>

        <div className="p-showcase">
          {gallery.map(({ image }, index) => {
            const imageUrl = image?.imgix_url || image?.url;

            if (!imageUrl) return null;

            return (
              <motion.img
                className="p-showcase__img"
                key={index}
                src={imageUrl}
                alt={`${data.title} showcase ${index + 1}`}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{
                  once: true,
                  margin: "-50px",
                }}
                transition={{
                  duration: 1,
                  ease: "anticipate",
                }}
              />
            );
          })}
        </div>

      </div>
    </div>
  );
}
