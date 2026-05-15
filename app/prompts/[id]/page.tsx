type Props = {
    params : Promise<{id:string}>
}

export default async function View({params}:Props) {

    const BASE_URL = "http://localhost:3000"

    const {id} = await params
    console.log(id);
    
    const res = await fetch(`${BASE_URL}/api/prompts/${id}`)

    const data = await res.json()
    console.log(data);

    const prompt = data.getAPrompt
    

    return (
        <div>
            <div className="bg-orange-50 rounded-2xl shadow-lg p-8 border border-orange-300 mx-10 my-20">
                <div className="flex justify-between">
                    <div>
                        <p className="pb-2 text-orange-950">PROMPTS DETAILS</p>
                        <h2 className="text-2xl font-bold text-orange-950 mb-2">{prompt.title}</h2>
                        <p className="text-orange-700 mb-6">{prompt.description}</p>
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
                            {prompt.promptText}
                        </p>
                        <div>
                            <p className="pb-2 text-orange-950 mt-4">TAGS</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                    {prompt.tags?.map((tag: string, index: number) => (
                        <span
                        key={index}
                        className="bg-orange-200 text-orange-900 px-3 py-1 rounded-full text-sm"
                        >
                        #{tag}
                        </span>
                    ))}
                </div>
                    </div>
                    </div>
                    

                    <div className="bg-orange-100 rounded-3xl p-5">
                        <div className="mb-2">
                            <p className=" text-orange-950">Category</p>
                            <p className="text-orange-700">{prompt.category}</p>
                        </div>
                        <div className="mb-2">
                            <p className=" text-orange-950">Author</p>
                            <p className="text-orange-700">{prompt.author}</p>
                        </div>
                        <div className="mb-4">
                            <p className=" text-orange-950">Created</p>
                            <p className="text-orange-700">{new Date(prompt.createdAt).toLocaleDateString()}</p>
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