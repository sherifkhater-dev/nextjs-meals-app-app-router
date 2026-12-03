//node
import fs from "node:fs";
//-----------
//libraries
import slugify from "slugify";
import xss from "xss";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
//------------
import sql from "better-sqlite3";

const s3 = new S3Client({
  region: "eu-north-1",
});

const db = sql("meals.db");

export async function getMeals() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  //   throw new Error("Loading meals faild...");
  return db.prepare("SELECT * FROM meals").all();
}

export function getMeal(slug) {
  return db.prepare("SELECT * FROM meals WHERE slug = ?").get(slug);
}

export async function saveMeal(meal) {
  meal.slug = slugify(meal.title, { lower: true });
  meal.instructions = xss(meal.instructions);

  const extension = meal.image.name.split(".").pop();
  const fileName = `${meal.slug}.${extension}`;
  const bufferedImage = await meal.image.arrayBuffer();
  const imageType = meal.image.type;

  await s3.send(
    new PutObjectCommand({
      Bucket: "sherif-nextjs-demo-users-image",
      Key: fileName,
      Body: Buffer.from(bufferedImage),
      ContentType: imageType,
    }),
  );

  meal.image = fileName;

  db.prepare(
    `
      INSERT INTO meals (title, summary, instructions, creator, creator_email, image, slug)
      VALUES (
      @title,
      @summary,
      @instructions,
      @creator,
      @creator_email,
      @image,
      @slug
      )
    `,
  ).run(meal);
}
