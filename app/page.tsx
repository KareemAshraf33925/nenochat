"use client";
import Sidebar from "@/components/Sidebar";
import Chatcontent from "@/components/Chatcontent";
import { useState } from "react";
export default function Home() {
  const [media, setMedia] = useState<boolean>(true);
  return (
    <div className="flex justify-center items-center md:grid  md:grid-cols-5">
      <Sidebar Media={media} Setmedia={setMedia} />
      <Chatcontent Media={media} Setmedia={setMedia} />
    </div>
  );
}
