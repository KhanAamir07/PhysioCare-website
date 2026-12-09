import {
  Activity,
  Instagram,
  Facebook,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Heart,
  MoveRight,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full border border-white/10" />

      <div className="container relative z-10">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.06] p-7 md:flex-row md:items-center md:p-9">
          <div>
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[2px] text-emerald-300">
              Your journey to recovery starts here
            </span>

            <h2 className="max-w-xl text-2xl font-bold leading-tight text-white md:text-3xl">
              Ready to move better and live healthier?
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-slate-300">
              Take the first step towards better mobility, recovery and a
              healthier lifestyle with personalized physiotherapy care.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-emerald-400 px-6 py-4 text-sm font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-300"
          >
            Book an Appointment
            <MoveRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div className="footer-brand-col">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/20">
                <Activity size={26} strokeWidth={2.5} />
              </span>

              <span>
                <span className="block text-2xl font-extrabold tracking-tight text-white">
                  physio<span className="text-emerald-400">care.</span>
                </span>
                <span className="mt-1 block text-[9px] font-bold tracking-[2px] text-slate-400">
                  MOVE WELL. LIVE WELL.
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-slate-300">
              Personalized physiotherapy care focused on recovery, mobility,
              comfort and a healthier lifestyle.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-400 hover:text-slate-950"
              >
                <Instagram size={18} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-400 hover:text-slate-950"
              >
                <Facebook size={18} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-400 hover:text-slate-950"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="mb-6 text-sm font-bold text-white">Quick Links</h3>

            <div className="flex flex-col gap-4">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Contact Us", "/contact"],
                ["Book an Appointment", "/contact"],
              ].map(([label, path]) => (
                <Link
                  key={label}
                  to={path}
                  className="group flex items-center gap-2 text-xs text-slate-300 transition-colors hover:text-emerald-300"
                >
                  <ArrowUpRight
                    size={14}
                    className="text-emerald-400 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-bold text-white">Our Services</h3>

            <div className="flex flex-col gap-4">
              {[
                "Orthopedic Physiotherapy",
                "Sports Rehabilitation",
                "Back & Neck Care",
                "Post-Surgical Recovery",
                "Pain Management",
                "Movement Rehabilitation",
              ].map((service) => (
                <Link
                  key={service}
                  to="/contact"
                  className="group flex items-center gap-2 text-xs text-slate-300 transition-colors hover:text-emerald-300"
                >
                  <ArrowUpRight
                    size={14}
                    className="text-emerald-400 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                  {service}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-bold text-white">Get In Touch</h3>

            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-emerald-300">
                  <MapPin size={17} />
                </span>
                <div>
                  <p className="mb-1 text-[10px] font-semibold text-white">
                    Our Location
                  </p>
                  <p className="text-xs leading-6 text-slate-300">
                    123 Wellness Avenue, Mumbai, India
                  </p>
                </div>
              </div>

              <a
                href="tel:+91111222333"
                className="flex items-center gap-3 text-xs text-slate-300 transition-colors hover:text-emerald-300"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-emerald-300">
                  <Phone size={17} />
                </span>
                +91 1111 222 333
              </a>

              <a
                href="mailto:hello@physiocare.example"
                className="flex items-center gap-3 text-xs text-slate-300 transition-colors hover:text-emerald-300"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-emerald-300">
                  <Mail size={17} />
                </span>
                hello@physiocare.example
              </a>

              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-emerald-300">
                  <Clock size={17} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">
                    24/7 Available
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    Open 7 days a week
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-400">
            © {currentYear}{" "}
            <span className="font-semibold text-white">PhysioCare.</span> All
            rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-slate-400">
            Made with{" "}
            <Heart size={13} className="fill-emerald-400 text-emerald-400" />{" "}
            for better health and wellness.
          </p>
        </div>
      </div>
    </footer>
  );
}
