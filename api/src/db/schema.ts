import {pgTable, pgEnum, uuid, text, timestamp, date, integer, numeric, jsonb, vector, index, check,} from "drizzle-orm/pg-core";

import { sql } from "drizzle-orm";

export const localeEnum = pgEnum("locale", ["en", "ar"]);

export const users = pgTable("users", {
    id: uuid("id").defaultRandom().primaryKey(),
    email: text("email").notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    locale: localeEnum("locale").notNull().default("en"),
    createdAt: timestamp("created_at", {
        withTimezone: true,
    }).notNull().defaultNow(),
});

export const categories = pgTable("categories", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").references(() => users.id, {
        onDelete: "cascade",
    }),
    nameEn: text("name_en").notNull(),
    nameAr: text("name_ar").notNull(),
});

export const receiptStatusEnum = pgEnum("receipt_status", [
    "processing",
    "needs_review",
    "confirmed",
    "failed",
]);

export const receipts = pgTable("receipts", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull().references(() => users.id, {
        onDelete: "cascade",
    }),
    merchant: text("merchant"),
    purchasedOn: date("purchased_on"),
    currency: text("currency").notNull().default("JOD"),
    totalMinor: integer("total_minor"),
    imagePath: text("image_path"),
    status: receiptStatusEnum("status").notNull().default("processing"),
    rawExtraction: jsonb("raw_extraction"),
    createdAt: timestamp("created_at", {
        withTimezone: true,
    }).defaultNow().notNull(),
}, 
(table) => [ 
    index("receipts_user_date_idx").on(
        table.userId,
        table.purchasedOn

    ),
    check(
         "confirmed_receipt_required_fields",
         sql`${table.status} <> 'confirmed'
         OR (${table.totalMinor} IS NOT NULL
         AND ${table.purchasedOn} IS NOT NULL)`
    ),
    ]
);

export const items = pgTable("items", {
    id: uuid("id").defaultRandom().primaryKey(),
    receiptId: uuid("receipt_id").notNull().references(() => receipts.id, {
        onDelete: "cascade",
    }),
     nameOriginal: text("name_original").notNull(),
    nameEn: text("name_en"),
    quantity: numeric("quantity", { precision: 12, scale: 3 }).notNull().default("1"),
    unitPriceMinor: integer("unit_price_minor"),
    lineTotalMinor: integer("line_total_minor").notNull(),
    categoryId: uuid("category_id").references(() => categories.id, {
        onDelete: "set null",
    }),
    embedding: vector("embedding", { dimensions: 768 }),
}, 
(table) => [
    index("items_receipt_id_idx").on(table.receiptId),
]
);

export const corrections= pgTable("corrections",
    {
        id: uuid("id").defaultRandom().primaryKey(),
        userId: uuid("user_id").notNull().references(
            () => users.id, {
                onDelete: "cascade",
            }),

        itemName: text("item_name").notNull(),

        categoryId: uuid("category_id").notNull().references(
            () => categories.id, {
                onDelete: "cascade",
            }),
            
        embedding: vector("embedding", {
            dimensions: 768,
        }),

        createdAt: timestamp("created_at", {
            withTimezone: true,
        }).defaultNow().notNull(),
    }, 
    (table) => [
        index("corrections_user_idx").on(table.userId),
    ]
);

