"use server";
import { prisma } from "@/lib/prisma";

export const getAll = async () => {
  const voters = await prisma.voters.findMany();

  return voters;
};

export const getOne = async (id: number) => {
  const voter = await prisma.voters.findUnique({ where: { voterID: id } });

  return voter;
};

export const create = async (formData: FormData) => {
  const voterID = Number(formData.get("voterID") as string);
  const voterPass = formData.get("voterPass") as string;
  const voterFName = formData.get("voterFName") as string;
  const voterMName = formData.get("voterMName") as string;
  const voterLName = formData.get("voterLName") as string;
  const voterStat = formData.get("voterStat") ? "Active" : "Inactive";

  await prisma.voters.create({
    data: {
      voterID: voterID,
      voterPass: voterPass,
      voterFName: voterFName,
      voterMName: voterMName,
      voterLName: voterLName,
      voterStat: voterStat,
      voted: "No",
    },
  });
};

export const update = async (id: number, formData: FormData) => {
  const voterID = Number(formData.get("voterID") as string);
  const voterPass = formData.get("voterPass") as string;
  const voterFName = formData.get("voterFName") as string;
  const voterMName = formData.get("voterMName") as string;
  const voterLName = formData.get("voterLName") as string;
  const voterStat = formData.get("voterStat") ? "Active" : "Inactive";
  const voted = formData.get("voted") as string;

  await prisma.voters.update({
    where: { voterID: id },
    data: {
      voterID: voterID,
      voterPass: voterPass,
      voterFName: voterFName,
      voterMName: voterMName,
      voterLName: voterLName,
      voterStat: voterStat,
      voted: voted,
    },
  });
};

export const deactivate = async (formData: FormData) => {
  const id = Number(formData.get("voterID") as string);

  await prisma.voters.update({
    where: { voterID: id },
    data: { voterStat: "Inactive" },
  });
};

export const logIn = async (prevState: object, formData: FormData) => {
  const voterID = Number(formData.get("voterID") as string);
  const voterPass = formData.get("voterPass") as string;

  const user = await prisma.voters.findFirst({
    where: { voterID: voterID, voterPass: voterPass },
  });

  if (!user)
    return {
      error: "Invalid ID or Password",
      success: false,
      voterID: null,
    };

  return { error: null, success: true, voterID: user.voterID };
};
