import { create, update } from "@/actions/candidates";
import { getAll } from "@/actions/positions";
import { Candidates } from "@prisma/client";
import Link from "next/link";
import React from "react";

interface Props {
  candidate?: Candidates;
}
const CandidatesAddEditForm = async ({ candidate }: Props) => {
  const action = candidate ? update.bind(null, candidate.candID) : create;
  const options = await getAll();
  return (
    <div className="card bg-base-200">
      <div className="text-3xl text-center">{candidate ? "Edit" : "Add"}</div>
      <div className="card-body">
        <form action={action}>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">First Name</legend>
            <input
              type="text"
              className="input"
              name="candFName"
              defaultValue={candidate ? candidate.candFName : ""}
            ></input>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Middle Name</legend>
            <input
              type="text"
              className="input"
              name="candMName"
              defaultValue={candidate ? candidate.candMName : ""}
            ></input>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Last Name</legend>
            <input
              type="text"
              className="input"
              name="candLName"
              defaultValue={candidate ? candidate.candLName : ""}
            ></input>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Position</legend>
            <select className="select" name="posID">
              <option defaultChecked></option>
              {options.map((option) => (
                <option key={option.posID} value={option.posID}>
                  {option.posName}
                </option>
              ))}
            </select>
          </fieldset>
          <fieldset className="fieldset">
            <label className="label">
              <input
                type="checkbox"
                className="checkbox"
                name="candStat"
                defaultChecked
              ></input>
              Active
            </label>
          </fieldset>
          <button type="submit" className="btn btn-accent btn-block mt-5">
            {candidate ? "Edit" : "Add"}
          </button>
        </form>
        <Link href="/candidates" className="btn btn-warning ">
          Back
        </Link>
      </div>
    </div>
  );
};

export default CandidatesAddEditForm;
