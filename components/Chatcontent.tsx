import React from "react";
import Image from "next/image";
export default function Chatcontent({
  Media,
  Setmedia,
}: {
  Media: boolean;
  Setmedia: (value: boolean) => void;
}) {
  return (
    <main
      className={`${Media ? "w-0" : "w-full "}
    bg-white md:col-span-3 lg:col-span-4 h-dvh`}
    >
      <header
        className="shadow-md w-full h-15 flex justify-end items-center 
      cursor-pointer"
      >
        <Image
          className="block mr-5 md:hidden"
          src={"/assets/icon/arrow.png"}
          alt="arrow"
          width={20}
          height={20}
          onClick={() => {
            Setmedia(!Media);
          }}
        />
      </header>
      <section className="content-chat w-full shadow-2xl h-3/4 overflow-auto"></section>
      <section className="chat flex justify-start items-center my-5 mx-5 flex-row gap-1.5">
        <input
          className="border border-black outline-0 py-3.5 px-2 w-full  rounded-2xl
          text-xl
        text-black placeholder:text-black"
          type="text"
          placeholder="Message"
        />
        <button className="bg-black text-white text-2xl py-1.5 px-2 rounded-xl">
          send
        </button>
      </section>
    </main>
  );
}
