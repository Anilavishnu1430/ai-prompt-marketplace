'use client';

import { useState } from "react";

interface PromptFormProps {
  mode?: 'Create' | 'Edit';
}

const categories = [
  'ChatGPT',
  'Midjourney',
  'Claude',
  'Gemini',
  'Copilot',
  'Other',
];


export default function PromptForm({ mode = 'Create' }: PromptFormProps) {

  const [formData, setFormData] = useState<{
  title: string,
  description: string,
  promptText: string,
  category: string,
  tags: string[],
  author: string
}>({
  title: "",
  description: "",
  promptText: "",
  category: "",
  tags: [],
  author: ""
})

  return (
    <section className="max-w-5xl  bg-white rounded-[2rem] shadow-xl border border-orange-100 p-8 md:p-12">
     <div className="flex justify-evenly">
        <div></div>
        <div>
             <div className="mb-8">
        <p className="text-xs tracking-[0.35em] uppercase text-orange-500 font-semibold mb-3">
          Add New Prompt
        </p>

        <h1 className="text-4xl font-bold text-orange-900 mb-3">
          {mode === 'Create' ? 'Create prompt' : 'Edit prompt'}
        </h1>

        <p className="text-orange-600 leading-relaxed">
          Build a reusable AI prompt and tag it with a category so your
          teammates can find it easily.
        </p>
      </div>

      <form className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-orange-900 mb-2">
              Title
            </label>
            <input
            value={formData.title}
              onChange={(e)=>setFormData({...formData,title:e.target.value})}
              type="text"
              placeholder="Prompt title"
              className="w-full h-14 px-5 rounded-full border border-orange-200 bg-[#f8fbff] focus:outline-none focus:ring-2 focus:ring-orange-300 placeholder:text-orange-400"
            />
            <p className="text-sm text-orange-500 mt-2">
              Use a short, descriptive title so prompts are easy to scan.
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-orange-900 mb-2">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e)=>setFormData({...formData,category:e.target.value})}
              className="w-full h-14 px-5 rounded-full border border-orange-200 bg-[#f8fbff] focus:outline-none focus:ring-2 focus:ring-orange-300"
            >
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
            <p className="text-sm text-orange-500 mt-2">
              Pick the tool or use case that best describes this prompt.
            </p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-orange-900 mb-2">
            Description
          </label>
          <textarea
          value={formData.description}
          onChange={(e)=>setFormData({...formData,description:e.target.value})}
            rows={4}
            placeholder="Short summary of the prompt"
            className="w-full px-5 py-4 rounded-3xl border border-orange-200 bg-[#f8fbff] focus:outline-none focus:ring-2 focus:ring-orange-300 placeholder:text-orange-400 resize-none"
          />
          <p className="text-sm text-orange-500 mt-2">
            Describe what this prompt achieves and when to use it.
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-orange-900 mb-2">
            Prompt text
          </label>
          <textarea
          value={formData.promptText}
          onChange={(e)=>setFormData({...formData,promptText:e.target.value})}
            rows={8}
            placeholder="Write the prompt text here"
            className="w-full px-5 py-4 rounded-3xl border border-orange-200 bg-[#f8fbff] focus:outline-none focus:ring-2 focus:ring-orange-300 placeholder:text-orange-400 resize-none"
          />
          <p className="text-sm text-orange-500 mt-2">
            Paste the full AI prompt here, including any instructions or
            context.
          </p>

          <div className="mt-3 rounded-2xl bg-orange-50 border border-orange-100 px-4 py-3 text-sm text-orange-600">
            Example: “Create a social media post for a SaaS launch with a
            friendly tone, three benefits, and a call to action.”
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-orange-900 mb-2">
              Tags (comma separated)
            </label>
            <input
            value={formData.tags}
              onChange={(e)=>setFormData({...formData,tags:e.target.value.split(",")})}
              type="text"
              placeholder="e.g. marketing, ai, productivity"
              className="w-full h-14 px-5 rounded-full border border-orange-200 bg-[#f8fbff] focus:outline-none focus:ring-2 focus:ring-orange-300 placeholder:text-orange-400"
            />
            <p className="text-sm text-orange-500 mt-2">
              Add related keywords to improve search and filtering.
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-orange-900 mb-2">
              Author
            </label>
            <input
            value={formData.author}
            onChange={(e)=>setFormData({...formData,author:e.target.value})}
              type="text"
              placeholder="Prompt author"
              className="w-full h-14 px-5 rounded-full border border-orange-200 bg-[#f8fbff] focus:outline-none focus:ring-2 focus:ring-orange-300 placeholder:text-orange-400"
            />
            <p className="text-sm text-orange-500 mt-2">
              Enter the creator name or team responsible for this prompt.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pt-2">
          <div>
            <h3 className="font-semibold text-orange-900 mb-1">
              Publish your AI prompt
            </h3>
            <p className="text-orange-600 text-sm leading-relaxed">
              Share the prompt with your collection so it can be searched and
              edited later.
            </p>
          </div>

          <button
            type="submit"
            className="bg-orange-950 text-orange-300 px-5 py-2 rounded-full border-2 border-orange-300 hover:text-orange-950 hover:bg-orange-300 transition"
          >
            {mode === 'Create' ? 'Create prompt' : 'Update prompt'}
          </button>
        </div>
      </form>
        </div>
        <div></div>
     </div>
    </section>
  );
}