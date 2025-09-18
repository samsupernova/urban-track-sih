import { useEffect, useRef } from "react";
import {
  AiOutlineThunderbolt,
  AiOutlineDashboard,
  AiOutlineHeatMap,
  AiOutlineTeam,
  AiOutlineFieldTime,
  AiOutlineCamera,
} from "react-icons/ai";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

function Home() {
  const controls = useAnimation();
  const [ref, inView] = useInView();

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  const uspFeatures = [
    {
      title: "Community Voice",
      description:
        "Connect with your community. See and upvote issues reported by others to give them more visibility and priority.",
      icon: <AiOutlineTeam className="h-12 w-12 text-violet-600" />,
    },
    {
      title: "Real-Time Tracking",
      description:
        "Never wonder about your complaint again. Get live, real-time updates from submission to resolution.",
      icon: <AiOutlineFieldTime className="h-12 w-12 text-violet-600" />,
    },
    {
      title: "Heatmap Prioritization",
      description:
        "Our intelligent heatmaps and upvoting system help city officials pinpoint and prioritize the most critical areas.",
      icon: <AiOutlineHeatMap className="h-12 w-12 text-violet-600" />,
    },
    {
      title: "Automated Routing",
      description:
        "Your complaint is automatically sent to the right department, ensuring a faster response without any confusion.",
      icon: <AiOutlineThunderbolt className="h-12 w-12 text-violet-600" />,
    },
    {
      title: "Post-Resolution Review",
      description:
        "After an issue is resolved, the community can review the outcome, ensuring accountability and transparency.",
      icon: <AiOutlineDashboard className="h-12 w-12 text-violet-600" />,
    },
    {
      title: "Photo & Location Reporting",
      description:
        "Easily report issues with photos and precise location data, providing city officials with all the context they need.",
      icon: <AiOutlineCamera className="h-12 w-12 text-violet-600" />,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="flex min-h-[50vh] flex-col items-center justify-center bg-violet-400 py-12 text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 text-5xl font-extrabold md:text-6xl"
        >
          Your City. Your Voice.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 max-w-2xl px-4 text-lg md:text-xl"
        >
          Report civic issues in your neighborhood with Urban Track. Potholes,
          streetlights, or trash bins—we help you get it resolved.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="rounded-full bg-violet-600 px-8 py-3 text-lg font-medium transition-transform hover:scale-105 hover:bg-violet-700"
        >
          Report an Issue Now
        </motion.button>
      </section>

      {/* Features/USPs Section */}
      <section className="bg-white pt-8 pb-16" ref={ref}>
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-12 text-4xl font-extrabold text-gray-800"
          >
            How We Empower You
          </motion.h2>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
            {uspFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial="hidden"
                animate={controls}
                variants={variants}
                transition={{ delay: index * 0.2 }}
                className="flex flex-col items-center rounded-2xl bg-violet-50 p-6 shadow-lg transition-transform hover:scale-105"
              >
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-violet-200">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-2xl font-bold text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
