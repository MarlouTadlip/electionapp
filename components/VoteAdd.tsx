"use client";
import { create } from "@/actions/votes";
import Link from "next/link";
import { useActionState, useState } from "react";
import { Positions, Prisma } from "@prisma/client";

type State = {
  error: string | null;
  success: boolean;
};

type CandidateWithPosition = Prisma.CandidatesGetPayload<{
  include: { positions: true };
}>;

interface Props {
  candidates: CandidateWithPosition[];
  positions?: Positions[];
}
const VoteAdd = ({ candidates, positions }: Props) => {
  const initState: State = { error: null, success: false };
  const [selectedPosition, setSelectedPosition] = useState<string>("");

  const handleSubmit = async (prevState: State, formData: FormData) => {
    const voterID = localStorage.getItem("voterID");
    formData.append("voterID", voterID || "");
    return await create(prevState, formData);
  };
  const [state, action] = useActionState(handleSubmit, initState);

  const filteredCandidates = selectedPosition
    ? candidates.filter((c) => c.positions.posID === Number(selectedPosition))
    : [];
  return (
    <div className="card bg-base-200">
      <div className="text-3xl text-center m-5">VOTE A CANDIDATE</div>
      <div className="card-body">
        {state ? <div className="text-red-500">{state.error}</div> : ""}
        <form action={action}>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Position</legend>
            <select
              className="select"
              name="posID"
              onChange={(e) => setSelectedPosition(e.target.value)}
            >
              <option defaultChecked></option>
              {positions?.map((position) => (
                <option key={position.posID} value={position.posID}>
                  {position.posName}
                </option>
              ))}
            </select>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Candidate</legend>
            <select
              className="select"
              name="candID"
              disabled={!selectedPosition}
            >
              {filteredCandidates.map((candidate) => (
                <option key={candidate.candID} value={candidate.candID}>
                  {candidate.candFName} {candidate.candMName}{" "}
                  {candidate.candLName}
                </option>
              ))}
            </select>
          </fieldset>
          <button type="submit" className="btn btn-accent btn-block mt-5">
            Vote
          </button>
        </form>
        <Link href="/dashboard/vote" className="btn btn-warning ">
          Back
        </Link>
      </div>
    </div>
  );
};

export default VoteAdd;
