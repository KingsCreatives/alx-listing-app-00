import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-footer text-white">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 gap-6 max-w-7xl mx-auto">
        {/* Left Section */}
        <section className="flex flex-col w-full md:w-1/2 gap-4">
          <Image src="/vector-2.png" width={40} height={40} alt="logo" className="text-white"/>
          <p className="text-sm md:text-base leading-relaxed">
            ALX is a platform where travelers can discover and book unique,
            comfortable, and affordable lodging options worldwide. From cozy
            city apartments and tranquil countryside retreats to exotic
            beachside villas, ALX connects you with the perfect place to stay
            for any trip.
          </p>
        </section>

        {/* Right Section */}
        <section className="w-full md:w-1/2 flex flex-col md:flex-row justify-between gap-6">
          {/* Explore */}
          <div className="text-center md:text-left">
            <h2 className="font-semibold mb-2 text-lg">Explore</h2>
            <ul className="flex flex-col gap-2 text-sm md:text-base">
              <li className="p-1 cursor-pointer hover:underline hover:shadow-lg">
                <Link href="#">Appointments in Dubai</Link>
              </li>
              <li className="p-2 cursor-pointer hover:underline hover:shadow-lg">
                <Link href="#">Hotels in New York</Link>
              </li>
              <li className="p-2 cursor-pointer hover:underline hover:shadow-lg">
                <Link href="#">Villa in Spain</Link>
              </li>
              <li className="p-2 cursor-pointer hover:underline hover:shadow-lg">
                <Link href="#">Mansion in Indonesia</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="text-center md:text-left">
            <h2 className="font-semibold mb-2 text-lg">Company</h2>
            <ul className="flex flex-col gap-2 text-sm md:text-base">
              <li className="p-2 cursor-pointer hover:underline hover:shadow-lg"><Link href="#">About us</Link></li>
              <li className="p-2 cursor-pointer hover:underline hover:shadow-lg"><Link href="#">Blog</Link></li>
              <li className="p-2 cursor-pointer hover:underline hover:shadow-lg"><Link href="#">Career</Link></li>
              <li className="p-2 cursor-pointer hover:underline hover:shadow-lg"><Link href="#">Customers</Link></li>
              <li className="p-2 cursor-pointer hover:underline hover:shadow-lg"><Link href="#">Brand</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div className="text-center md:text-left">
            <h2 className="font-semibold mb-2 text-lg">Help</h2>
            <ul className="flex flex-col gap-2 text-sm md:text-base">
              <li className="p-2 cursor-pointer hover:underline hover:shadow-lg">
              <Link href="#">Support</Link>
              </li>
              <li className="p-2 cursor-pointer hover:underline hover:shadow-lg"><Link href="#">Cancel booking</Link></li>
              <li className="p-2 cursor-pointer hover:underline hover:shadow-lg"><Link href="#">Refund process</Link></li>
            </ul>
          </div>
        </section>
      </div>
    </footer>
  );
};

export default Footer;
