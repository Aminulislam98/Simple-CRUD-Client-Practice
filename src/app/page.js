import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className=" px-10 py-10">
      <Link href={"/users"}>
        <button className="bg-green-600 text-white py-2 px-4 rounded cursor-pointer">
          All users
        </button>
      </Link>
    </div>
  );
}
