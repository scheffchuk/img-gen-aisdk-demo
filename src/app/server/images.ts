"use server";

import { generateText } from "ai";
import fs from "node:fs";

export async function generateImage(prompt: string) {
  const result = await generateText({
    model: "gemini-2.5-flash-image-preview",
    prompt,
  });

  // Save generated images
  let savedFileName: string | null = null;
  for (const file of result.files) {
    if (file.mediaType.startsWith("image/")) {
      const timestamp = Date.now();
      const fileName = `generated-${timestamp}.png`;

      await fs.promises.writeFile(`public/${fileName}`, file.uint8Array);
      savedFileName = fileName;
    }
  }

  if (savedFileName) {
    // Return a `public/`-served path for next/image (e.g. /generated-123.png)
    return `/${savedFileName}`;
  }

  throw new Error("No image files were generated");
}
