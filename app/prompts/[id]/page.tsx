export default function View() {
    return (
        <div>
            <div className="bg-orange-50 rounded-2xl shadow-lg p-8 border border-orange-300 mx-30 my-20">
                <div className="flex justify-between">
                    <div>
                        <p className="pb-2 text-orange-950">PROMPTS DETAILS</p>
                        <h2 className="text-2xl font-bold text-orange-950 mb-2">YouTube Script Generator</h2>
                        <p className="text-orange-700 mb-6">Generate educational YouTube scripts.</p>
                    </div>
                    <div className="flex gap-4 mb-8">
                        <button className="bg-orange-950 text-orange-300 w-40 h-10 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
                            Copy Prompt
                        </button>
                        <button className="bg-orange-950 text-orange-300 w-40 h-10 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
                            Edit Prompt
                        </button>
                    </div>

                </div>


                <div className="flex justify-between">
                    <div className="bg-orange-100 rounded-3xl p-5">
                        <p className="pb-2 text-orange-950">PROMPT TEXT</p>
                        <p className="text-orange-700 bg-white p-10 rounded-4xl">
                            Write a 5 minute script explaining Server Components in Next.js.
                        </p>
                        <div>
                            <p className="pb-2 text-orange-950 mt-4">TAGS</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-orange-200 text-orange-900 px-3 py-1 rounded-full text-sm">#youtube</span>
                    <span className="bg-orange-200 text-orange-900 px-3 py-1 rounded-full text-sm">#education</span>
                    <span className="bg-orange-200 text-orange-900 px-3 py-1 rounded-full text-sm">#script</span>
                </div>
                    </div>
                    </div>
                    

                    <div className="bg-orange-100 rounded-3xl p-5">
                        <div className="mb-2">
                            <p className=" text-orange-950">Category</p>
                            <p className="text-orange-700">ChatGpt</p>
                        </div>
                        <div className="mb-2">
                            <p className=" text-orange-950">Author</p>
                            <p className="text-orange-700">Amritha</p>
                        </div>
                        <div className="mb-4">
                            <p className=" text-orange-950">Created</p>
                            <p className="text-orange-700">12/5/2026</p>
                        </div>
                        <div className="flex flex-col">
                            <button className="bg-orange-200 text-orange-900 mb-4 w-20 h-10 rounded-full text-sm font-medium hover:bg-orange-300 transition">
                                Saved
                            </button>
                            <button className="bg-orange-200 text-orange-900 w-80 h-10 rounded-full text-sm font-medium hover:bg-orange-300 transition">
                                Delete Prompt
                            </button>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}