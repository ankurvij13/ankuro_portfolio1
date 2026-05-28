import "swiper/css";
import "swiper/css/navigation";

import "./ProjectsCarousel.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

function ProjectsCarousel() {
  const projects = [
    {
      title: "Los Angeles",
      description:
        "Famous for Hollywood, beaches, nightlife, and sunny California vibes.",
      image:
        "losangeles.jpg",
    },
    {
      title: "London",
      description:
        "Historic city known for Big Ben, red buses, royal culture, and modern life.",
      image: "/london.jpg",
    },
    {
      title: "Rio de Janeiro",
      description:
        "Beautiful beaches, mountains, football culture, and the Christ the Redeemer statue.",
      image:
        "rio.jpg",
    },
    {
      title: "Tokyo",
      description:
        "A futuristic city blending anime culture, skyscrapers, temples, and amazing food.",
      image:
        "tokyo.jpg",
    },
  ];

  return (
    <section className="carousel-section">
      <h2>Travel on my mind</h2>

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
        }}
      >
        {projects.map((project, index) => (
          <SwiperSlide key={index}>
            <div className="project-card">
              <img
                src={project.image}
                alt={project.title}
              />

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default ProjectsCarousel;