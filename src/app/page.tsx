"use client";
import Image from "next/image";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to My Website</h1>
      <p className="mb-6">
        This is a simple Next.js 15 + Tailwind CSS site with Home, About & Contact pages.
      </p>
      <div className="flex justify-center">
        <Image
          src="/img.jpg" // yahan apni file ka naam lagao
          alt="img.jpg"
          width={400}
          height={300}
          className="rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
};

export default HomePage;
