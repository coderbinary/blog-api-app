
import { useState } from "react";
import { RichTextEditor } from "./RichTextEditor";

export function EditorTest() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="overflow-hidden rounded-xl border border-gray-300 bg-white">
          <input
            type="text"
            placeholder="Post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border-b border-gray-200 px-5 py-5 text-2xl font-bold text-gray-900 outline-none placeholder:text-gray-300"
          />

          <RichTextEditor
            content={content}
            onChange={setContent}
          />
        </div>

        <div className="rounded-xl border border-gray-300 bg-white p-4">
          <h2 className="font-semibold">Title</h2>
          <p className="mt-2 text-sm text-gray-600">{title || "No title yet"}</p>

          <h2 className="mt-4 font-semibold">Generated JSON string</h2>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap text-xs">
            {content}
          </pre>
        </div>
      </div>
    </main>
  );
}
