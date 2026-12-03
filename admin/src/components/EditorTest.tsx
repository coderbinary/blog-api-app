import { useState } from "react";
import type { JSONContent } from "@tiptap/react";
import { RichTextEditor } from "./RichTextEditor";
import { useCategories } from "../hooks/useCategories";
import { usePostCreation } from "../hooks/usePostCreation";

export function EditorTest() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState<JSONContent>({
    type: "doc",
    content: [{ type: "paragraph" }],
  });
  const [categoryId, setCategoryId] = useState("");
  const { data } = useCategories();
  const categories = data.categories;

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const submitter = e.nativeEvent.submitter as HTMLButtonElement | null;

    const published = submitter?.value === "publish";

    createPostMutation.mutate({
      title,
      description,
      categoryId: Number(categoryId),
      content,
      published,
    },
      {
        onSuccess: () => {
          setTitle("");
          setDescription("");
          setContent({
            type: "doc",
            content: [{ type: "paragraph" }],
          });
        },
      },
    );
  }

  const createPostMutation = usePostCreation();

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-3xl space-y-4">
        {createPostMutation.isSuccess && (
          <p className="text-green-600 text-center">
            Post created successfully!
          </p>
        )}
        {createPostMutation.isPending && (
          <p className="text-center">Creating post...</p>
        )}

        {createPostMutation.isError && (
          <p className="text-red-600">
            {createPostMutation.error.message}
          </p>
        )}
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-xl border border-gray-300 bg-white"
        >
          <input
            type="text"
            placeholder="Post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border-b border-gray-200 px-5 py-5 text-2xl font-bold text-gray-900 outline-none placeholder:text-gray-300"
          />

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            required
            className="w-full border-b border-gray-200 px-5 py-3 text-gray-700 outline-none"
          >
            <option value="" disabled>
              Select a category
            </option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <div className="space-y-2">
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={300}
              rows={3}
              placeholder="Write a short description of your post (optional)..."
              className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />

            <div className="flex justify-end">
              <span className="text-xs text-gray-400">
                {description.length}/300 characters
              </span>
            </div>
          </div>

          <RichTextEditor content={content} onChange={setContent} />

          <div className="m-4 flex gap-3">
            <button
              type="submit"
              name="action"
              value="draft"
              className="rounded-lg border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-100"
            >
              Save Draft
            </button>

            <button
              type="submit"
              name="action"
              value="publish"
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              Publish
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}