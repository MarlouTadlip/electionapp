import { create, update } from "@/actions/voters";
import { Voters } from "@prisma/client";
import Link from "next/link";
import React from "react";

interface Props {
  voter?: Voters;
}
const VotersAddEditForm = ({ voter }: Props) => {
  const action = voter ? update.bind(null, voter.voterID) : create;
  return (
    <div className="card bg-base-200">
      <div className="text-3xl text-center">{voter ? "Edit" : "Add"}</div>
      <div className="card-body">
        <form action={action}>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Voter ID</legend>
            <input
              type="number"
              className="input"
              name="voterID"
              defaultValue={voter ? voter.voterID : ""}
            ></input>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Password</legend>
            <input
              type="password"
              className="input"
              name="voterPass"
              defaultValue={voter ? voter.voterPass : ""}
            ></input>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">First Name</legend>
            <input
              type="text"
              className="input"
              name="voterFName"
              defaultValue={voter ? voter.voterFName : ""}
            ></input>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Middle Name</legend>
            <input
              type="text"
              className="input"
              name="voterMName"
              defaultValue={voter ? voter.voterMName : ""}
            ></input>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Last Name</legend>
            <input
              type="text"
              className="input"
              name="voterLName"
              defaultValue={voter ? voter.voterLName : ""}
            ></input>
          </fieldset>
          <fieldset className="fieldset">
            <label className="label">
              <input
                type="checkbox"
                className="checkbox"
                name="posStat"
                defaultChecked
              ></input>
              Active
            </label>
          </fieldset>
          <button type="submit" className="btn btn-accent btn-block mt-5">
            {voter ? "Edit" : "Add"}
          </button>
        </form>
        <Link href="/voters" className="btn btn-warning ">
          Back
        </Link>
      </div>
    </div>
  );
};

export default VotersAddEditForm;
