import Link from "next/link";
import "./globals.css";



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">

        <header className="bg-orange-200 w-full h-24 flex justify-between items-center px-10">
          <Link href={'/'}>
          <h1 className="text-orange-950 text-3xl font-bold">
            AI Prompt Marketplace
          </h1>
          </Link>
          <div className="flex gap-6">
            <Link href={'/prompts'}>
            <button className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
              Browse Prompts
            </button>
            </Link>
            <Link href={'/prompts/saved'}>
            <button className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
              Collections
            </button>
            </Link>
            <Link href={'/prompts/add'}>
            <button className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
              Add Prompts
            </button>
            </Link>
          </div>
        </header>


        {children}
        <footer className="bg-orange-200 text-orange-950 w-full h-15">
          <p className="text-center mt-5">All rights Reserved Under @aipromptmarketplace.com - 2026</p>
        </footer>
      </body>
    </html>
  );
}
