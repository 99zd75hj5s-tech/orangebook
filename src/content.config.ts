import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders'; // 新增：引入 glob 加载器

// 定义 writing 集合的规则
const writing = defineCollection({
  // 使用 glob 加载器，告诉 Astro 去哪里找 Markdown 文件
  loader: glob({ pattern: "**/*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(), // 必须有标题，且是字符串
    date: z.coerce.date(),  // 必须有日期，并自动转换为日期对象
  }),
});

// 导出所有集合
export const collections = { writing };