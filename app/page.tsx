import Link from "next/link";


export default function Home() {
  return (
    <div className="py-30 px-10 flex">
      <div className="w-180">
        <button className="bg-orange-100 text-orange-300 px-5 py-2 rounded-full border-2 mb-6">
              AI Prompt Marketplace 
          </button>
          <h1 className="text-3xl font-bold text-orange-900 mb-4">Discover, create, and share powerful AI prompts</h1>
          <p className="text-orange-600 mb-6">
          Save prompt templates for ChatGPT, Midjourney, Claude, and more.
          Search by title, category, tags, and curate your favorite AI workflows.
        </p>
        <div className="flex gap-4">
          <Link href={'/prompts'}>
          <button className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">Browse Prompt</button>
          </Link>
          <Link href={'/prompts/add'}>
          <button className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">Add Prompt</button>
          </Link>
        </div>
      </div>
      <div className="bg-orange-200 p-10 rounded-2xl">
          <p className="pb-6 text-orange-950">PROMPT STATS</p>
          <div className="flex justify-center gap-4">
            <div className="bg-orange-100 p-10 rounded-2xl">
              <p className="pb-5 text-orange-950">Prompts saved</p>
              <p className="text-orange-500 text-2xl">Create your first prompt</p>
            </div>
            <div className="bg-orange-100 p-10 rounded-2xl">
              <p className="pb-5 text-orange-950">Categories ready</p>
              <p className="text-orange-500 text-2xl">AI Copy, Art, Workflow</p>
            </div>
          </div>
      </div>
    </div>

    
  );
}
