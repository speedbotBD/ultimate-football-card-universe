const { z } = require("zod");

const createPackSchema = z.object({
    name: z.string().trim().min(2, "Pack name required"),
    description: z.string().trim().optional(),
    spinCost: z.coerce.number().min(0),
    cards: z.string().transform((val, ctx) => {
        try {
            const parsed = JSON.parse(val);
            if (!Array.isArray(parsed)) throw new Error();
            return parsed;
        } catch {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "cards must be valid JSON array",
            });
            return z.NEVER;
        }
    }),
    published: z.coerce.boolean().optional(),
});

module.exports = { createPackSchema };