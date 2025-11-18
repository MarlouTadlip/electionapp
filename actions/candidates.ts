"use server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export const getAll = async () => {
  const candidates = await prisma.candidates.findMany({
    include: { positions: true },
  });
  return candidates;
};

export const getAllActive = async () => {
  const candidates = await prisma.candidates.findMany({
    where: { candStat: "Active" },
    include: { positions: true },
  });
  return candidates;
};

export const getOne = async (id: number) => {
  const candidate = await prisma.candidates.findUnique({
    where: { candID: Number(id) },
    include: { positions: true },
  });

  return candidate;
};

export const create = async (formData: FormData) => {
  const candFName = formData.get("candFName") as string;
  const candMName = formData.get("candMName") as string;
  const candLName = formData.get("candLName") as string;
  const posID = Number(formData.get("posID") as string);
  const candStat = formData.get("candStat") ? "Active" : "Inactive";

  await prisma.candidates.create({
    data: {
      candFName: candFName,
      candMName: candMName,
      candLName: candLName,
      posID: posID,
      candStat: candStat,
    },
  });
  redirect("/candidates/view");
};

export const update = async (id: number, formData: FormData) => {
  const candFName = formData.get("candFName") as string;
  const candMName = formData.get("candMName") as string;
  const candLName = formData.get("candLName") as string;
  const posID = Number(formData.get("posID") as string);
  const candStat = formData.get("candStat") ? "Active" : "Inactive";

  await prisma.candidates.update({
    where: { candID: id },
    data: {
      candFName: candFName,
      candMName: candMName,
      candLName: candLName,
      posID: posID,
      candStat: candStat,
    },
  });
  redirect("/candidates/view");
};

export const deactivate = async (formData: FormData) => {
  const candID = Number(formData.get("candID") as string);

  await prisma.candidates.update({
    where: { candID: candID },
    data: {
      candStat: "Inactive",
    },
  });
};
