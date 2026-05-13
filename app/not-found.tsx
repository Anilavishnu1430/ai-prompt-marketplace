import Link from "next/link";

export default function Notfound() {
    return (
        <div className="m-10 flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-center text-orange-950 text-3xl font-bold mb-2">404</h1>
            <p className="text-center text-orange-950 text-3xl font-bold mb-2">Page Not Found</p>
            <p className="text-orange-700 mb-6 text-center max-w-md">The page you are looking for does not exist. It might have been deleted or the link is incorrect.</p>
            <div className="flex gap-4">
                <Link href={'/'}>
                <button className="bg-orange-950 text-orange-300 w-50 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
                Go Home
            </button>
            </Link>
            <Link href={'/prompts'}>
            <button className="bg-orange-950 text-orange-300 w-50 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
                Browse Prompt
            </button>
            </Link>
            </div>
        </div>
    );
}
