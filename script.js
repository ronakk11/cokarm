const descriptions = {
  coworking: "Co-working spaces at CoKarm are designed to foster productivity, collaboration, and comfort. Our modern infrastructure includes high-speed internet, ergonomic seating, private cabins, and communal lounges. Whether you’re a solo entrepreneur, a growing team, or a remote worker, our coworking environment gives you the flexibility and community to thrive. We aim to create a space where networking happens organically and ideas turn into real opportunities. From quiet zones for deep work to coffee corners for casual meetups, every corner of our coworking space is tailored for efficiency and innovation. Join our diverse community and experience work, redefined.",

  startup: "Starting a new venture can be challenging, but at CoKarm, we're here to support you at every step. Our startup help service offers mentoring, investor connects, legal guidance, pitch deck support, and strategic advisory—all under one roof. We work closely with budding entrepreneurs to understand their vision and provide tailored resources that help them scale efficiently. Whether you need market validation, funding advice, or just a sounding board for your ideas, our experienced mentors and ecosystem partners have your back. With regular networking events and demo days, we also connect you with potential investors and co-founders.",

  registration: "Company registration can be daunting, especially for first-time founders. CoKarm simplifies this process through professional consultancy and documentation services. We guide you through every step of registering your business—choosing the right business structure, filing applications, and ensuring compliance. Our experts ensure that your company is legally sound and ready to operate with confidence. We also assist with PAN, GST, MSME, and FSSAI registrations as per your business needs. This service saves time, avoids errors, and helps you get started on your entrepreneurial journey without unnecessary legal complications or delays.",

  freelance: "Freelancers are the heart of the modern workforce. CoKarm supports independent professionals by providing them with a dynamic work environment, networking platforms, and job boards. We help freelancers connect with clients, collaborate on projects, and upskill through regular workshops. Our freelance support system includes legal contract templates, invoicing tools, and payment tracking systems to make your professional life easier. Whether you’re a designer, writer, developer, or consultant, our ecosystem helps you stay connected and competitive in the gig economy. Build your brand, grow your client base, and work flexibly at CoKarm.",

  workshops: "Every week, CoKarm hosts skill-based workshops, training sessions, and expert talks to empower individuals and businesses. Our sessions cover topics ranging from digital marketing and coding to finance, leadership, and mental wellness. These workshops are conducted by industry professionals and are open to freelancers, startups, and corporate teams alike. Not only do they help you stay updated with the latest trends and tools, but they also provide networking opportunities. Whether you’re looking to upskill, switch careers, or explore something new, our workshops are a valuable resource for your personal and professional development.",

  brainstorm: "Ideas flourish in the right environment. That’s why CoKarm offers dedicated brainstorm rooms designed for creativity, team collaboration, and problem-solving. Equipped with whiteboards, sticky walls, and brainstorming kits, these rooms provide a distraction-free zone where your team can innovate freely. Ideal for strategy meetings, product design sessions, or campaign planning, our brainstorm rooms inspire out-of-the-box thinking. You can book these rooms by the hour or for full-day innovation sprints. CoKarm believes that a change of setting often leads to breakthrough solutions—and our brainstorm rooms are built to make that happen.",

  events: "Community events are at the heart of CoKarm. We host weekly and monthly events including startup mixers, TED-style talks, founder meetups, pitch nights, and cultural gatherings. These events foster connection, idea exchange, and collaboration within our diverse member base. Whether you're looking to find a co-founder, hire talent, or simply meet like-minded individuals, our events offer the perfect platform. With food, fun, and networking in equal measure, CoKarm community events are designed to build strong personal and professional relationships that last beyond the workspace.",

  internships: "At CoKarm, we connect students and freshers with meaningful internship opportunities across diverse startups and SMEs. We collaborate directly with our community startups to create real-world learning experiences that build both technical and soft skills. These internships often transition into Pre-Placement Offers (PPOs), ensuring a smooth bridge between academics and the professional world. We also conduct mock interviews, resume reviews, and career-building sessions to prepare interns for success. Whether you're looking to gain experience or land your first job, CoKarm is your launchpad."

};

function showDetails(serviceKey) {
  document.getElementById("popupTitle").innerText = serviceKey
    .replace(/^\w/, c => c.toUpperCase())
    .replace(/([A-Z])/g, " $1")
    .trim();
  document.getElementById("popupDescription").innerText = descriptions[serviceKey];
  document.getElementById("servicePopup").style.display = "flex";
}

function closePopup() {
  document.getElementById("servicePopup").style.display = "none";
}
function toggleMenu() {
  const mobileMenu = document.getElementById("mobileMenu");
  mobileMenu.classList.toggle("show");
}
document.addEventListener("DOMContentLoaded", () => {
  const flowchartBoxes = document.querySelectorAll(".flowchart-box");

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        flowchartBoxes.forEach((box, index) => {
          setTimeout(() => {
            box.classList.add("visible");
          }, index * 300); // stagger each box
        });
        observer.unobserve(entry.target); // stop observing
      }
    });
  }, { threshold: 0.3 });

  const flowchartSection = document.querySelector(".flowchart-container");
  observer.observe(flowchartSection);
});

document.addEventListener('DOMContentLoaded', () => {
  const API = 'http://localhost:3000/api/register';
  const form = document.getElementById('registrationForm');
  const statusEl = document.getElementById('status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    statusEl.textContent = '⏳ Submitting...';

    const data = Object.fromEntries(new FormData(form).entries());

    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(async (res) => {
        const body = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(body.message || 'Server error');
        statusEl.style.color = 'lightgreen';
        statusEl.textContent = '✅ Registered successfully!';
        form.reset();
      })
      .catch((err) => {
        console.error(err);
        statusEl.style.color = 'salmon';
        statusEl.textContent = '❌ Submission failed. Try again.';
      });
  });
});