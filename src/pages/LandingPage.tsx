import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { TopNav } from "../components/TopNav";

import sparegrisImg from "../assets/mascot/Sparegris.png";

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-[54rem] bg-[#FFF1EB] text-[#1A1A1A]">
      <TopNav />

      <main>
        <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:px-12 lg:py-20">
          <div className="max-w-[540px]">
            <span className="inline-block rounded-full bg-[#FC9783] px-6 py-3 text-base font-normal text-white sm:text-[19px]">
              For deg som kjøper bolig for første gang
            </span>

            <h1 className="mt-5 text-3xl font-medium leading-[1.18] tracking-tight text-[#1A1A1A] sm:text-4xl lg:text-[42px]">
              Ditt første hjem, helt nytt og i 3D.
            </h1>

            <div className="mt-8">
              <Link
                to="/boligprosjekter"
                className="inline-flex items-center gap-2 rounded-full bg-[#6C7CE6] px-7 py-3.5 text-base font-semibold text-white shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition hover:bg-[#5768D6]"
              >
                Kom i gang
                <ArrowRight className="h-4 w-4 stroke-[2.25]" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <img
              src={sparegrisImg}
              alt="BoligKompis sparegris"
              className="w-full max-w-[340px] object-contain sm:max-w-[400px] lg:max-w-[430px]"
            />
          </div>
        </section>
      </main>
    </div>
  );
};
