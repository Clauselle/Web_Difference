"use client";

import Image from "next/image";
import { Button } from "./UI/Button";
import React from "react";

export const Hero: React.FC = () => {
  return (
<section
      className="min-h-screen flex items-center justify-center px-4 relative"
    >
      <div className="w-full max-w-5xl text-center flex flex-col items-center gap-6">

        {/* Bulle */}
        <div className="flex items-center gap-2 bg-white text-black px-8 py-5 rounded-full font-semibold uppercase tracking-wide shadow-[0_0px_40px_rgba(255,255,255,0.45)]">
          <Image src="/img/2_Logo_Bulle.png" alt="Bulle" width={50} height={50} />
          <h1 className="font-extrabold text-2xl">
            Créer un site web <span className="underline text-3xl inline-block -rotate-2" style={{animation: "pulseScale 1.8s ease-in-out infinite",}}>vraiment</span>  unique
          </h1>
        </div>

        {/* Headline */}
        <div className="mt-4 max-w-[800px]">
          <h1 className="text-3xl sm:text-5xl md:text-6xl leading-[0.9] text-white">
            Votre <span className="text-emerald-300">site</span> doit{" "}
            <span className="text-emerald-300">donner envie</span>
            <br />
            de <span className="text-emerald-300">rester</span>, pas de{" "}
            <span className="relative inline-block">
              <span className="text-emerald-300">revenir <span className="text-white">en</span> arrière</span>
              <span className="absolute left-0 right-0 top-1/2 h-[4px] bg-[rgb(25,32,30)] rounded"></span>
            </span>
            .
          </h1>
        </div>

        {/* Subheadline */}
        <p className="text-gray-300 max-w-2xl">
          Design moderne, SEO solide, Suivi complet : <br className="hidden sm:block" />
          on construit un site qui retient vos visiteurs et vous apporte des résultats.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
          {/* Bouton 1 */}
          <Button type="primary">Prendre RDV</Button>
          {/* Bouton 2 */}
          <Button>Découvrir nos projets</Button>
        </div>

        {/* Ptit Click */}
        <div className="relative -mt-10"
            style={{
              marginLeft: "-470px",
              animation: "softBounce 2.2s ease-in-out infinite",
            }}
        >
          <Image
            src="/img/3_Un_Ptit_Click.png"
            alt="p'tit clic"
            width={150}
            height={150}
          />
        </div>

      </div>
    </section>
  );
};