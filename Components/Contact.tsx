import { FaGithub, FaLinkedin } from "react-icons/fa";
export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32"
    >
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-6xl font-bold">
          Let's Build Something Great.
        </h2>

        <p className="mt-8 text-zinc-400">
          Looking for opportunities in AI,
        Software Engineering.
        </p>

        <a
          href="mailto:navasshaikh2004@gmail.com"
          className="
            inline-block
            mt-10
            bg-purple-600
            px-8
            py-4
            rounded-xl
          "
        >
          Contact Me
        </a>

      </div>
      <div className="mt-10 flex justify-center gap-4">

  <a
  href="https://github.com/Navas-1311"
  target="_blank"
  className="
    border
    border-zinc-700
    px-6
    py-3
    rounded-xl
    transition-all
    duration-300
    hover:border-purple-500
    hover:text-purple-400
    hover:shadow-[0_0_25px_rgba(168,85,247,0.6)]
  "
>
   <FaGithub />
</a>

</div>
<div className="flex justify-center gap-4 mt-8">

 <a
  href="https://www.linkedin.com/in/smn02/"
  target="_blank"
  className="
    border
    border-zinc-700
    px-6
    py-3
    rounded-xl
    transition-all
    duration-300
    hover:border-purple-500
    hover:text-purple-400
    hover:shadow-[0_0_25px_rgba(168,85,247,0.6)]
  "
>
   <FaLinkedin />
</a>

</div>
    </section>
  );
}