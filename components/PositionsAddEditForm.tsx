import { create, update } from "@/actions/positions";
import { Positions } from "@prisma/client";
import Link from "next/link";
import React from "react";

interface Props {
  position?: Positions;
}
const PositionsAddEditForm = ({ position }: Props) => {
  const action = position ? update.bind(null, position.posID) : create;
  return (
    <div className="card bg-base-200">
      <div className="text-3xl text-center">{position ? "Edit" : "Add"}</div>
      <div className="card-body">
        <form action={action}>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Name</legend>
            <input
              type="text"
              className="input"
              name="posName"
              defaultValue={position ? position.posName : ""}
            ></input>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Number of Positions</legend>
            <input
              type="number"
              className="input"
              name="numOfPositions"
              defaultValue={position ? position.numOfPositions : ""}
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
            {position ? "Edit" : "Add"}
          </button>
        </form>
        <Link href="/positions" className="btn btn-warning ">
          Back
        </Link>
      </div>
    </div>
  );
};

export default PositionsAddEditForm;
