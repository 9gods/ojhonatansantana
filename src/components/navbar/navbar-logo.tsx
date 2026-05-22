import Image from "next/image";

export const NavbarLogo = () => {
  return (
    <div className="flex h-fit w-fit items-center justify-end">
      <Image
        src={"/jsnav.svg"}
        width={35}
        height={58}
        alt="JS Logo"
        priority
        unoptimized
        className="block h-auto w-8.75 shrink-0"
      />
    </div>
  );
};
