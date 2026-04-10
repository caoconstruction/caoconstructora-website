import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.string().optional(),
		}),
});

const courses = defineCollection({
	// Load Markdown and MDX files in the `src/content/courses/` directory.
	loader: glob({ base: './src/content/courses', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: z.object({
		title: z.string(),
		description: z.string(),
		instructor: z.object({
			name: z.string(),
			bio: z.string(),
			image: z.string(),
		}),
		badges: z.object({
			new: z.string(),
			spots: z.string(),
			urgent: z.string(),
		}),
		cta: z.object({
			primary: z.string(),
			secondary: z.string(),
		}),
		contact: z.object({
			title: z.string(),
			subtitle: z.string(),
		}),
		details: z.object({
			duration: z.object({
				days: z.number(),
				hoursPerDay: z.number(),
				totalHours: z.number(),
			}),
			location: z.object({
				venue: z.string(),
				address: z.string(),
				city: z.string(),
			}),
			includes: z.array(z.string()),
			requirements: z.array(z.string()),
			benefits: z.array(z.string()),
		}),
		topics: z.array(z.string()),
	}),
});

export const collections = { blog, courses };
