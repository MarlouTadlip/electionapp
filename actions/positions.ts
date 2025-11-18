"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const getAll = async () => {
  const positions = await prisma.positions.findMany();

  return positions;
};

export const getAllActive = async () => {
  const positions = await prisma.positions.findMany({
    where: { posStat: "Active" },
  });
  return positions;
};

export const getOne = async (id: number) => {
  const position = await prisma.positions.findUnique({
    where: { posID: Number(id), posStat: "Active" },
  });

  return position;
};

export const create = async (formData: FormData) => {
  const posName = formData.get("posName") as string;
  const numOfPositions = Number(formData.get("numOfPositions") as string);
  const posStat = formData.get("posStat") ? "Active" : "Inactive";

  await prisma.positions.create({
    data: {
      posName: posName,
      numOfPositions: numOfPositions,
      posStat: posStat,
    },
  });
  redirect("/positions/view");
};

export const update = async (id: number, formData: FormData) => {
  const posName = formData.get("posName") as string;
  const numOfPositions = Number(formData.get("numOfPositions") as string);
  const posStat = formData.get("posStat") ? "Active" : "Inactive";

  await prisma.positions.update({
    where: { posID: id },
    data: {
      posName: posName,
      numOfPositions: numOfPositions,
      posStat: posStat,
    },
  });
  redirect("/positions/view");
};

export const deactivate = async (formData: FormData) => {
  const posID = Number(formData.get("posID") as string);
  await prisma.positions.update({
    where: { posID: posID },
    data: { posStat: "Inactive" },
  });
  revalidatePath("/positions/view");
};
