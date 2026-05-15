"use client"
import Link from "next/link";
import { useEffect, useState } from "react";


export default function Prompts() {

    const BASE_URL = 'http://localhost:3000'

    const [prompts, setPrompts] = useState<any[]>([])
    console.log(prompts);


    useEffect(() => {
        fetch(`${BASE_URL}/api/prompts`).then((res: any) => res.json()).
            then((data: any) => setPrompts(data.allPrompts)).
            catch((err: any) => console.log(err)
            )
    }, [])

    return (
        <div className="px-20">
            <div className="border border-orange-900 bg-white shadow-xl rounded-3xl h-50 m-10">
                <div className="flex mx-20 my-10 gap-16">
                    <div>
                        <p className="pb-2 text-orange-950">PROMPTS LIBRARY</p>
                        <h1 className="text-orange-950 text-3xl font-bold mb-2">Search, filter, and manage AI prompts.</h1>
                        <p className="text-orange-700 mb-2">
                            Explore categorized prompts, save favorites, and quickly copy prompt text
                            for ChatGPT, Midjourney, Claude, and more.
                        </p>
                    </div>
                    <div>
                        <Link href={'/prompts/add'}>
                            <button className="bg-orange-950 text-orange-300 w-50 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
                                Add New Prompt
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="flex justify-evenly">
                <div>
                    <input type="text" className="border border-orange-900 bg-orange-200 rounded-4xl ps-10 w-100 h-15" placeholder="Search By Title" />
                </div>
                {/* <div>
                    <input type="text" className="border border-orange-900 bg-orange-200 rounded-4xl ps-10 w-100 h-15" placeholder="All category" />
                    <select name="" id="" style={{ 'left': '100px' }}>
                        <option value="">ChatGpt</option>
                    </select>
                </div> */}
                <div className="mb-4">
                    <select
                        className="border border-orange-900 bg-orange-200 rounded-4xl ps-10 w-100 h-15"
                    >
                        <option>ChatGPT</option>
                        <option>Midjourney</option>
                        <option>Claude</option>
                    </select>
                </div>
            </div>
            <div className="flex justify-evenly w-200 my-10">
                <button className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
                    chatGpt
                </button>
                <button className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
                    Midjourney
                </button>
                <button className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
                    Claude
                </button>
                <button className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
                    copywriting
                </button>
                <button className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
                    Automation
                </button>
                <button className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition">
                    Design
                </button>
            </div>
            <div className="flex flex-wrap gap-6">
                {
                    prompts.map((item: any) => (
                        <div
                            key={item._id}
                            className="max-w-md bg-orange-50 rounded-2xl shadow-lg p-6 border border-orange-300 mb-10"
                        >
                            <div className="flex justify-between items-center">
                                <button className="bg-orange-100 text-orange-300 px-5 py-2 rounded-full border-2 mb-6">
                                    {item.category}
                                </button>

                                <button className="bg-orange-100 text-orange-300 px-5 py-2 rounded-full border-2 mb-6">
                                    Copy
                                </button>
                            </div>

                            <h2 className="text-xl font-bold text-orange-950 mb-2">
                                {item.description}
                            </h2>

                            <p className="text-orange-700 mb-4">
                                {item.promptText}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {item.tags?.map((tag: any,index:any) => (
                                    <span key={index}
                                        className="bg-orange-200 text-orange-900 px-3 py-1 rounded-full text-sm"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>

                            <hr />

                            <div className="flex mt-4 justify-between">
                                <div className="text-orange-600 mb-4">
                                    <p>{item.author}</p>
                                    <p>{item.createdAt}</p>
                                </div>

                                <div className="flex gap-3">
                                    <button className="bg-orange-200 text-orange-900 w-20 h-10 rounded-full text-sm font-medium hover:bg-orange-300 transition">Saved</button>
                                    <Link href={`/prompts/${item._id}`}>
                                    <button className="bg-orange-200 text-orange-900 w-20 h-10 rounded-full text-sm font-medium hover:bg-orange-300 transition">View</button>
                                    </Link>
                                    <button className="bg-orange-200 text-orange-900 w-20 h-10 rounded-full text-sm font-medium hover:bg-orange-300 transition">Delete</button>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>

        </div>
    );
}
