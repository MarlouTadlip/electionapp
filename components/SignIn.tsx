"use client";
import { logIn } from "@/actions/voters";
import Link from "next/link";
import { redirect } from "next/navigation";
import { useActionState, useEffect } from "react";

type State = {
  error: string | null;
  success: boolean;
  voterID: number | null;
};
const SignIn = () => {
  const initState: State = { error: null, success: false, voterID: null };
  const [state, formAction] = useActionState(logIn, initState);
  useEffect(() => {
    if (state.success && state.voterID) {
      localStorage.setItem("voterID", state.voterID.toString());
      redirect("/dashboard");
    }
  }, [state]);
  return (
    <div className="card bg-base-200">
      <div className="text-3xl text-center">SIGN IN</div>
      <div className="card-body">
        <form action={formAction}>
          {state ? <div className="text-red-500">{state.error}</div> : ""}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Voter ID</legend>
            <input type="number" className="input" name="voterID"></input>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Password</legend>
            <input type="password" className="input" name="voterPass"></input>
          </fieldset>
          <button type="submit" className="btn btn-accent btn-block mt-5">
            Sign In
          </button>
        </form>
        <Link href="/" className="btn btn-warning ">
          Back
        </Link>
      </div>
    </div>
  );
};

export default SignIn;
