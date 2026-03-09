import React from "react";

export default function Sidebar({
  Media,
  Setmedia,
}: {
  Media: boolean;
  Setmedia: (value: boolean) => void;
}) {
  return (
    <div
      className={`${Media ? "w-full" : "w-0 "}
                 md:col-span-2 lg:col-span-1 h-dvh md:border-r-2 md:border-zinc-900
                flex items-start justify-start gap-2.5 flex-col pl-2 pt-2`}
    >
      <h1
        className="text-black text-3xl cursor-pointer"
        onClick={() => {
          Setmedia(!Media);
        }}
      >
        Neno
      </h1>
      <input
        className="border border-black outline-0 py-2 px-7 rounded-2xl
        text-black placeholder:text-black"
        type="text"
        placeholder="Search..."
      />
    </div>
  );
}
