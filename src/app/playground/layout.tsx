import Link from "next/link";

export default function PlaygroundLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="p-6">
      <nav  className="mb-6 flex space-x-6">
        <Link href={"/playground/find-play"}>Find & Play</Link>
        <Link href={"/playground/games"}>Games</Link>
        <Link href={"/playground/players"}>Players</Link>
        <Link href={"/playground/add-game"}>Add game</Link>
      </nav>
     <div className="space-y-6">
        {children}
      </div>
    </div>
  );
}
