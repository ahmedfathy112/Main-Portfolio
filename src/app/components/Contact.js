"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";

const contactCards = [
  {
    label: "Email",
    value: "ahmedfathy241110@gmail.com",
    href: "mailto:ahmedfathy241110@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+201060733679",
    href: "tel:+201060733679",
    icon: Phone,
  },
  {
    label: "WhatsApp",
    value: "Quick chat",
    href: "https://wa.me/201060733679",
    icon: MessageCircle,
  },
  {
    label: "Location",
    value: "Egypt, Algharbiah, Elmahalla Elkobra",
    icon: MapPin,
  },
];

function Contact() {
  const contactForm = useRef(null);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!contactForm.current) {
      return;
    }

    setIsSending(true);

    try {
      await emailjs.sendForm(
        "service_ydq7hod",
        "template_un9433f",
        contactForm.current,
        "Qy_gtKV_i7kNrc_-_",
      );

      contactForm.current.reset();

      Swal.fire({
        title: "Message sent",
        text: "I'll get back to you soon.",
        icon: "success",
        confirmButtonColor: "#06b6d4",
      });
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: "Message not sent",
        text: "Please try again or reach out by email.",
        icon: "error",
        confirmButtonColor: "#06b6d4",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030014] font-sans text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.2),_transparent_30%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(255,255,255,0.04)_0%,transparent_25%,transparent_75%,rgba(255,255,255,0.02)_100%)] opacity-60" />

      <section className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-xl">
          <div className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-slate-300">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            Contact
          </div>
          <a
            href="mailto:ahmedfathy241110@gmail.com"
            className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition duration-300 hover:border-cyan-300 hover:bg-cyan-400/20"
          >
            Start with email
            <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <article className="animate-fade-in rounded-[32px] border border-white/10 bg-white/[0.04] p-6 shadow-[0_0_90px_rgba(99,102,241,0.16)] backdrop-blur-2xl lg:col-span-5 lg:p-8">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-sm text-slate-300">
              <MessageCircle className="h-4 w-4 text-fuchsia-400" />
              Let&apos;s start a conversation
            </p>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Have a project in mind? I&apos;m ready to help.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              I&apos;m available for freelance work, collaborations, and UI
              improvements. If you need a portfolio, landing page, dashboard, or
              product interface, send a message and I&apos;ll reply with the
              next step.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {["Freelance", "Remote friendly", "Quick response"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 space-y-3">
              {contactCards.map(({ label, value, href, icon: Icon }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/10"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                      <Icon className="h-5 w-5 text-cyan-300" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                        {label}
                      </p>
                      <p className="mt-1 truncate text-sm font-medium text-slate-100">
                        {value}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                  </a>
                ) : (
                  <div
                    key={label}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                      <Icon className="h-5 w-5 text-cyan-300" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                        {label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-slate-100">
                        {value}
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>
          </article>

          <article className="animate-fade-in rounded-[32px] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-2xl lg:col-span-7 lg:p-8">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                  Message form
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-white">
                  Tell me what you&apos;re building.
                </h2>
              </div>
              <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 p-2">
                <Send className="h-5 w-5 text-cyan-300" />
              </div>
            </div>

            <form ref={contactForm} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="user_name"
                    type="text"
                    required
                    autoComplete="name"
                    className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:bg-cyan-400/5"
                    placeholder="Your name"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="user_email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:bg-cyan-400/5"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="7"
                  className="w-full resize-none rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:bg-cyan-400/5"
                  placeholder="Share a bit about the project, timeline, or the kind of help you need."
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-400">
                  I usually reply within 24 hours.
                </p>
                <button
                  type="submit"
                  disabled={isSending}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(168,85,247,0.25)] transition duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSending ? "Sending..." : "Send message"}
                  <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </form>
          </article>
        </div>
      </section>
    </main>
  );
}
  /* Legacy implementation kept out of the runtime build.
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_ydq7hod",
        "template_un9433f",
        form.current,
        "Qy_gtKV_i7kNrc_-_",
      )
      .then(
        (result) => {
          console.log(result.text);
          Swal.fire({
            title: "Message Sent!",
            icon: "success",
            draggable: true,
          });
        },
        (error) => {
          console.log(error.text);
        },
      );
    alert("Thank you for message");
  };
  return (
    <>
      <section className=" bg-black rounded-[20px] min-h-[120vh] p-[30px] pt-10 flex justify-center flex-col w-full max-md:min-h-[150vh]">
        <article className="flex flex-row w-full justify-start">
          <h2 className="text-white text-[40px] font-bold font-['Roboto Slab']">
            Contact
          </h2>
          <div className="w-72 h-[0px] mt-[35px] ml-[20px] border-2 border-red-500"></div>
        </article>
        <article
          className="w-3/5  h-[588px] flex flex-col mt-[35px] mx-auto bg-black rounded-[20px] border-2 border-neutral-800 p-[30px] pl-[40px] max-md:pl-[20px] max-md:w-full max-md:translate-x-0"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          <div className="w-96 max-md:w-full">
            <span className="text-neutral-400 text-[25px] font-normal font-['Poppins'] uppercase leading-[41px]">
              I
            </span>
            <span className="text-neutral-400 text-[25px] font-normal font-['Poppins'] lowercase leading-[41px]">
              ’M ALWAYS OPEN TO DISCUSSING PRODUCT
              <br />
            </span>
            <span className="text-gray-200 text-[25px] font-semibold font-['Poppins'] lowercase leading-[41px]">
              DESIGN WORK OR PARTNERSHIPS.
            </span>
          </div>
          <form
            className="w-full flex flex-col mt-[40px]"
            ref={form}
            onSubmit={sendEmail}
          >
            <div className="w-full relative flex flex-col">
              <label
                htmlFor="name"
                className="text-neutral-400 text-base font-medium font-['DM Sans'] mb-3"
              >
                *name
              </label>
              <input
                name="user_name"
                type="text"
                className="bg-transparent border-b-2 rounded-md  border-zinc-800 outline-none text-white"
              ></input>
            </div>
            <div className="w-full relative flex flex-col mt-[20px]">
              <label
                htmlFor="email"
                className="text-neutral-400 text-base font-medium font-['DM Sans'] mb-3"
              >
                *Email
              </label>
              <input
                name="user_email"
                type="Email"
                className="bg-transparent border-b-2 rounded-md  border-zinc-800 outline-none text-white"
              ></input>
            </div>
            <div className="w-full relative flex flex-col mt-[20px]">
              <label
                htmlFor="message"
                className="text-neutral-400 text-base font-medium font-['DM Sans'] mb-3"
              >
                *Message
              </label>
              <input
                name="message"
                type="text"
                className="bg-transparent border-b-2 rounded-md  border-zinc-800 outline-none text-white max-md:h-[40px]"
              ></input>
            </div>
            <button
              type="submit"
              value="Send"
              className="flex  text-white mt-[25px] items-center justify-center border-2 w-32 h-[50px] rounded-xl text-center"
            >
              Submit
            </button>
          </form>
        </article>
      </section>
    </>
  );
}

*/

export default Contact;
