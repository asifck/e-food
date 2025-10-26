-- CreateTable
CREATE TABLE "Giftcard" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "imagePath" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Giftcard_pkey" PRIMARY KEY ("id")
);
