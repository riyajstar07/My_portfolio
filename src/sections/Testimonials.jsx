import { testimonials } from "../constants";
import TitleHeader from "../components/TitleHeader";

// SVG Avatar Components with theme-matching colors
const MaleAvatar = ({ name }) => {
  const colors = ["#839cb5", "#2d2d38", "#5a6a7a"];
  const colorIndex = name.length % colors.length;
  const bgColor = colors[colorIndex];

  return (
    <svg viewBox="0 0 60 60" className="w-12 h-12 rounded-full">
      <circle cx="30" cy="30" r="30" fill={bgColor} />
      <circle cx="30" cy="22" r="10" fill="#d9ecff" />
      <path d="M12 55 Q12 38, 30 38 Q48 38, 48 55" fill="#d9ecff" />
    </svg>
  );
};

const FemaleAvatar = ({ name }) => {
  const colors = ["#839cb5", "#6b7c8d", "#5a6a7a"];
  const colorIndex = name.length % colors.length;
  const bgColor = colors[colorIndex];

  return (
    <svg viewBox="0 0 60 60" className="w-12 h-12 rounded-full">
      <circle cx="30" cy="30" r="30" fill={bgColor} />
      <circle cx="30" cy="22" r="10" fill="#d9ecff" />
      <path d="M12 55 Q12 38, 30 38 Q48 38, 48 55" fill="#d9ecff" />
      <ellipse cx="30" cy="22" rx="14" ry="12" fill="#1c1c21" />
      <circle cx="30" cy="22" r="10" fill="#d9ecff" />
    </svg>
  );
};

const TeamAvatar = ({ name }) => {
  const colors = ["#2d2d38", "#3d4a5a", "#4a5a6a"];
  const colorIndex = name.length % colors.length;
  const bgColor = colors[colorIndex];

  return (
    <svg viewBox="0 0 60 60" className="w-12 h-12 rounded-full">
      <circle cx="30" cy="30" r="30" fill={bgColor} />
      <circle cx="20" cy="22" r="7" fill="#d9ecff" />
      <path d="M8 48 Q8 34, 20 34 Q32 34, 32 48" fill="#d9ecff" />
      <circle cx="40" cy="22" r="7" fill="#839cb5" />
      <path d="M28 48 Q28 34, 40 34 Q52 34, 52 48" fill="#839cb5" />
    </svg>
  );
};

const Avatar = ({ gender, name }) => {
  switch (gender) {
    case "male":
      return <MaleAvatar name={name} />;
    case "female":
      return <FemaleAvatar name={name} />;
    case "team":
      return <TeamAvatar name={name} />;
    default:
      return <MaleAvatar name={name} />;
  }
};

const Testimonials = () => {
  return (
    <section id="testimonials" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="What People Say About Me?"
          sub="⭐️ Recommendations from colleagues and mentors"
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article key={index} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-stars" aria-label="5 out of 5 rating">
                  {Array.from({ length: 5 }, (_, starIndex) => (
                    <img
                      key={starIndex}
                      src="/images/star.png"
                      alt="star"
                      className="testimonial-star"
                    />
                  ))}
                </div>
                <span className="testimonial-badge">Verified</span>
              </div>

              <p className="testimonial-quote">“{testimonial.review}”</p>

              <div className="testimonial-person">
                <div className="testimonial-avatar-wrap">
                  <Avatar gender={testimonial.gender} name={testimonial.name} />
                </div>
                <div>
                  <p className="testimonial-name">{testimonial.name}</p>
                  <p className="testimonial-handle">{testimonial.mentions}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
