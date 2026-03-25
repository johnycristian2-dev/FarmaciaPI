ALTER TABLE "Produto"
ADD COLUMN "imagens" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];

UPDATE "Produto"
SET "imagens" = ARRAY["imagem"]
WHERE COALESCE(array_length("imagens", 1), 0) = 0;
