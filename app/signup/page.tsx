import { create } from "@/actions/voters";
import Link from "next/link";

const page = () => {
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="card bg-base-200">
        <div className="text-3xl text-center">SIGN UP</div>
        <div className="card-body">
          <form action={create}>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Voter ID</legend>
              <input type="number" className="input" name="voterID"></input>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Password</legend>
              <input type="password" className="input" name="voterPass"></input>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">First Name</legend>
              <input type="text" className="input" name="voterFName"></input>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Middle Name</legend>
              <input type="text" className="input" name="voterMName"></input>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Last Name</legend>
              <input type="text" className="input" name="voterLName"></input>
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
              Sign Up
            </button>
          </form>
          <Link href="/" className="btn btn-warning ">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
