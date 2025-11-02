import Link from "next/link";

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="p-6">
      <nav className="mb-6 flex space-x-6">
        <Link href="/blog/events" className="text-gray-600 hover:text-gray-400">
          Events
        </Link>
        <Link href="/blog/add-event" className="text-gray-600 hover:text-gray-400">
          Add Event
        </Link>
      </nav>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
}