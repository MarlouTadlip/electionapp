"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const getAll = async () => {
  const votes = await prisma.votes.findMany({
    include: { positions: true, candidates: true },
  });

  return votes;
};

export const getOne = async (id: number) => {
  const vote = await prisma.votes.findUnique({ where: { voteID: id } });

  return vote;
};

export const create = async (prevState: object, formData: FormData) => {
  const posID = Number(formData.get("posID") as string);
  const voterID = Number(formData.get("voterID") as string);
  const candID = Number(formData.get("candID") as string);

  const alreadyVoted = await prisma.voters.findFirst({
    where: { voterID: voterID, voted: "Yes" },
  });

  if (alreadyVoted)
    return { error: "Already Voted, cannot vote anymore", success: false };
  const alreadyExists = await prisma.votes.findFirst({
    where: {
      voterID,
      candID,
    },
  });
  if (alreadyExists) return { error: "Vote already exists", success: false };

  const position = await prisma.positions.findUnique({ where: { posID } });
  if (!position) return { error: "Position not found", success: false };

  const voteCount = await prisma.votes.count({ where: { posID, voterID } });

  if (voteCount >= position?.numOfPositions)
    return { error: "Position limit reached", success: false };

  await prisma.votes.create({ data: { posID, voterID, candID } });
  return { error: null, success: true };
};

export const votesPerVoters = async (id: number) => {
  const votes = await prisma.votes.findMany({
    where: { voterID: id },
    include: { positions: true, candidates: true },
  });

  return votes;
};

export const vote = async (formData: FormData) => {
  const id = formData.get("voterID") as string;
  await prisma.voters.update({
    where: { voterID: Number(id) },
    data: { voted: "Yes" },
  });
  redirect("/dashboard/vote");
};
