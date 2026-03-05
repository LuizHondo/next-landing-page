import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" title="Home Page">
      <Image alt="website logo" src="/logo.svg" width={116} height={32} />
    </Link>
  );
}
