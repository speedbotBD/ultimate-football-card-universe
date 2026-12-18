const { z } = require("zod");
const { RARITIES, POSITIONS } = require("../../models/player.model");

const createPlayerSchema = z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),
    position: z.enum(POSITIONS),
    club: z.string().trim().min(2, "Club name required"),
    country: z.string().trim().min(2, "Country name required"),
    baseOVR: z.coerce.number().min(1).max(99),
    maxOVR: z.coerce.number().min(1).max(99),
    rarity: z.enum(RARITIES),
    published: z.coerce.boolean().optional(),
});

module.exports = { createPlayerSchema };