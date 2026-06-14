import Image from "next/image";
import Link from "next/link";

import { Badge } from "../ui/badge";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-solar-navy text-white min-h-screen">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2200&q=85"
          alt="Solar panels installed on a modern roof"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-solar-navy via-solar-navy/84 to-solar-navy/18" />
      </div>

      <div className="relative grid min-h-[calc(100vh-4rem)] items-center py-20 px-24 sm:px-36 lg:px-54 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-3xl">
          <Badge variant="soft" className="border-white/20 bg-white/10 text-white">
            Solar energy, built for ownership
          </Badge>

          <h1 className="mt-6 text-5xl font-semibold tracking-normal sm:text-6xl lg:text-7xl">
            Buy solar like a premium product.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78">
            Discover panels, batteries, inverters, and complete kits with clear pricing, expert guidance, and flexible installment options.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/hero" className="pill-button">
              Shop systems
              <svg className="h-4 w-4 inline-block ml-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <Link href="/contact" className="tab">
              Talk to an advisor
            </Link>
          </div>
        </div>

        <div className="hidden justify-end lg:flex">
          <div className="w-full max-w-sm rounded-lg border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-sm text-white/70">Estimated monthly savings</span>
              <svg className="h-5 w-5 text-solar-orange" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" fill="currentColor" />
              </svg>
            </div>

            <div className="mt-5 text-5xl font-semibold"># 350K</div>

            <p className="mt-3 text-sm leading-6 text-white/68">Based on a 7.2 kW system with battery-ready inverter and local utility offset.</p>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {['7.2 kW', '25 yrs', '0 down'].map((item) => (
                <div key={item} className="rounded-md bg-white/10 py-3 text-sm font-semibold">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;