import React from "react";
import { Button} from "../ui/button";
import { Input } from "../ui/input";
import Accomodation from "../common/Accomodation";
import Image from "next/image";
import SearchBar from "../common/SearchBar";

const Header: React.FC = () => {
  return (
    <>
      <header>
         <section className="flex justify-between items-center py-5 md:mx-3 md:mb-6">
           <div>
            <Image src="/logo.png" height={40} width={40} alt="logo"/>
           </div>

          <SearchBar/>

          <div className="flex justify-between items-center gap-3 max-w-[34rem]:gap-2">
           <Button className="bg-green  text-white font-semibold cursor-pointer">Signup</Button>
           <Button className="bg-white shadow-sm text-black font-semibold cursor-pointer">Signin</Button>
         </div>
         </section>

         <section className="hidden md:flex md:justify-between md:items-center md:gap-2 md:mx-3 md:shadow-md">
            <Accomodation image="/icons/apartment 1.png" name={"Apartment"}/>
            <Accomodation image="/icons/farm.png" name={"Countryside"} clx="col-span-1 "/>
            <Accomodation image="/icons/island (1) 1.png" name={"Island"} />
            <Accomodation image="/icons/key-chain 1.png" name={"New"} />
            <Accomodation image="/icons/living-room 1.png" name={"Cabin"} />
            <Accomodation image="/icons/mansion 1.png" name={"Mansion"} />
            <Accomodation image="/icons/palm-tree 1.png" name={"Tropical"} />
            <Accomodation image="/icons/swimming-pool 1.png" name={"Beach house"} />
            <Accomodation image="/icons/tent 1.png" name={"Camping"} />
            <Accomodation image="/icons/treehouse (1) 1.png" name={"Treehouse"} />
            <Accomodation image="/icons/vacations 1.png" name={"Pool"} />
            <Accomodation image="/icons/villa 1.png" name={"Villa"}/>
         </section>
      </header>
    </>
  );
}

export default Header;