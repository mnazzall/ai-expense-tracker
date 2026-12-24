-- Custom SQL migration file, put your code below! --

INSERT INTO categories (name_en, name_ar, user_id)
SELECT name_en, name_ar, NULL
FROM (
    VALUES
        ('Groceries', 'البقالة'),
        ('Restaurants', 'المطاعم'),
        ('Coffee', 'القهوة'),
        ('Transportation', 'المواصلات'),
        ('Fuel', 'الوقود'),
        ('Shopping', 'التسوق'),
        ('Healthcare', 'الرعاية الصحية'),
        ('Entertainment', 'الترفيه'),
        ('Education', 'التعليم'),
        ('Utilities', 'الفواتير والخدمات'),
        ('Housing', 'السكن'),
        ('Subscriptions', 'الاشتراكات'),
        ('Personal Care', 'العناية الشخصية'),
        ('Travel', 'السفر'),
        ('Other', 'أخرى')
) AS defaults(name_en, name_ar)
WHERE NOT EXISTS (
    SELECT 1
    FROM categories c
    WHERE c.name_en = defaults.name_en
      AND c.user_id IS NULL
);