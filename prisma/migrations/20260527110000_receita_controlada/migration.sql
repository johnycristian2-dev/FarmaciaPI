ALTER TABLE "Produto"
ADD COLUMN "exigeReceita" BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE "Pedido"
ADD COLUMN "receitaArquivoUrl" TEXT,
ADD COLUMN "receitaStatus" TEXT NOT NULL DEFAULT 'nao_aplicavel',
ADD COLUMN "receitaEnviadaEm" TIMESTAMP(3),
ADD COLUMN "receitaValidadaEm" TIMESTAMP(3);
