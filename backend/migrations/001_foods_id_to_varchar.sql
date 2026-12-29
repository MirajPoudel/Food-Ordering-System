DO $$
BEGIN
    IF EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_schema = current_schema()
          AND table_name = 'foods'
          AND column_name = 'id'
          AND data_type = 'integer'
    ) THEN
        ALTER TABLE foods ALTER COLUMN id DROP DEFAULT;
        ALTER TABLE foods
            ALTER COLUMN id TYPE VARCHAR(10)
            USING id::text;
    END IF;
END;
$$;
