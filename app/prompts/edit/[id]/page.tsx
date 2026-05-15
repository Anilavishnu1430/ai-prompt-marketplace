import PromptForm from '@/app/components/PromtForm'

export default function Edit() {
  return (
    // <div className="m-10">
    //         <div className="bg-orange-50 rounded-2xl shadow-lg p-8 border border-orange-300 max-w-3xl mx-auto">
    //             <p className="pb-2 text-orange-950">EDIT PROMPT</p>
    //             <h2 className="text-2xl font-bold text-orange-950 ">Update Prompt</h2>
    //             <p className="text-sm text-orange-600 my-2">
    //                 Build a resuable AI prompt and tag it with a category so your teammates can find it easily
    //             </p>
    //             <div className="flex justify-between">
    //                 <div className="mb-4 me-3">
    //                     <label className="block text-orange-900 font-semibold mb-2">Title</label>
    //                     <input
    //                         type="text"
    //                         className="w-full border border-orange-300 rounded-2xl px-4 py-2 bg-white text-orange-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
    //                         placeholder="Prompt title"
    //                     />
    //                     <p className="text-sm text-orange-600 mt-1">
    //                         Use a short, descriptive title so prompts are easy to scan.
    //                     </p>
    //                 </div>
    //                 <div className="mb-4">
    //                     <label className="block text-orange-900 font-semibold mb-2">Category</label>
    //                     <select
    //                         className="w-full border border-orange-300 rounded-2xl px-4 py-2 bg-white text-orange-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
    //                     >
    //                         <option>ChatGPT</option>
    //                         <option>Midjourney</option>
    //                         <option>Claude</option>
    //                     </select>
    //                     <p className="text-sm text-orange-600 mt-1">
    //                         Pick the tool or use case that best describes this prompt.
    //                     </p>
    //                 </div>
    //             </div>
    //             <div className="mb-4">
    //                 <label className="block text-orange-900 font-semibold mb-2">Description</label>
    //                 <textarea
    //                     className="w-full border border-orange-300 rounded-2xl px-4 py-2 bg-white text-orange-900 focus:outline-none focus:ring-2 focus:ring-orange-400"

    //                     placeholder="Short summary of the prompt"
    //                 ></textarea>
    //                 <p className="text-sm text-orange-600 mt-1">
    //                     Describe what this prompt achieves and when to use it.
    //                 </p>
    //             </div>
    //             <div className="mb-4">
    //                 <label className="block text-orange-900 font-semibold mb-2">Prompt Text</label>
    //                 <textarea
    //                     className="w-full border border-orange-300 rounded-2xl px-4 py-2 bg-white text-orange-900 focus:outline-none focus:ring-2 focus:ring-orange-400"

    //                     placeholder="Write the prompt text here"
    //                 ></textarea>
    //                 <p className="text-sm text-orange-600 mt-1">
    //                     Paste the full AI prompt here, including any instructions or context.
    //                 </p>
    //                 <p className="text-sm text-orange-600 mt-1 bg-orange-100 p-2 rounded-2xl">
    //                     Example: "Create a social media post for a SaaS launch with a friendly tone, three benefits, and a call to action."
    //                 </p>
    //             </div>
    //             <div className="flex justify-between">
    //                 <div className="mb-4 me-3">
    //                     <label className="block text-orange-900 font-semibold mb-2">Tags (comma separated)</label>
    //                     <input
    //                         type="text"
    //                         className="w-full border border-orange-300 rounded-2xl px-4 py-2 bg-white text-orange-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
    //                         placeholder="e.g. marketing, ai, productivity"
    //                     />
    //                     <p className="text-sm text-orange-600 mt-1">
    //                         Add related keywords to improve search and filtering.
    //                     </p>
    //                 </div>
    //                 <div className="mb-6">
    //                     <label className="block text-orange-900 font-semibold mb-2">Author</label>
    //                     <input
    //                         type="text"
    //                         className="w-full border border-orange-300 rounded-2xl px-4 py-2 bg-white text-orange-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
    //                         placeholder="Prompt author"
    //                     />
    //                     <p className="text-sm text-orange-600 mt-1">
    //                         Enter the creator name or team responsible for this prompt.
    //                     </p>
    //                 </div>
    //             </div>
    //             <div className="flex justify-between">
    //                 <div className="mb-6">
    //                     <h3 className="text-lg font-semibold text-orange-900 mb-2">Update an exisiting prompt</h3>
    //                     <p className="text-sm text-orange-600">
    //                         Share the prompt with your collection so it can be searched and edited later.
    //                     </p>
    //                 </div>
    //                 <div className="flex justify-end">
    //                     <button className="bg-orange-950 text-orange-300 w-40 h-12 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
    //                         Update Prompt
    //                     </button>
    //                 </div>
    //             </div>
    //         </div>
    //     </div>
    <div className="min-h-screen bg-orange-100 py-10 px-100">
                <PromptForm mode='Create'/>
            </div>
  );
}