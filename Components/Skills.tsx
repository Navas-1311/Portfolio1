const skillGroups = {
  "AI / ML": [
    "YOLOv8",
    "MediaPipe",
    "OpenCV",
  ],

   "Programming Languages": [
    "Java",
    "Python",
    "JavaScript",
  ],

  Frontend: [
    "React.js",
    "HTML5",
    "CSS3",
  ],

  Backend: [
    "Node.js",
    "Express.js",
    "Socket.io",
  ],

  Database: [
    "MongoDB",
    "SQL",
  ],
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold mb-16">
          Tech Stack
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {Object.entries(skillGroups).map(
            ([title, items]) => (
              <div
                key={title}
                className="glass rounded-3xl p-8"
              >
                <h3 className="text-2xl font-bold mb-6">
                  {title}
                </h3>

                <div className="flex flex-wrap gap-3">

                  {items.map((item) => (
                    <span
                      key={item}
                      className="
                        bg-purple-500/10
                        text-purple-300
                        px-4
                        py-2
                        rounded-full
                      "
                    >
                      {item}
                    </span>
                  ))}

                </div>

              </div>
            )
          )}

        </div>

      </div>
    </section>
  );
}