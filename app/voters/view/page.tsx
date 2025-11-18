import { deactivate, getAll } from "@/actions/voters";
import { Voters } from "@prisma/client";
import Link from "next/link";
import React from "react";

const page = async () => {
  const voters: Voters[] = await getAll();
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="card bg-base-200">
        <div className="text-3xl text-center m-5">voterS MANAGEMENT</div>
        <div className="card-body">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Middle Name</th>
                <th>Last Name</th>
                <th>Status</th>
                <th>Voted?</th>
              </tr>
            </thead>
            <tbody>
              {voters.map((voter: Voters) => (
                <tr key={voter.voterID}>
                  <td>{voter.voterID}</td>
                  <td>{voter.voterFName}</td>
                  <td>{voter.voterMName}</td>
                  <td>{voter.voterLName}</td>
                  <td>{voter.voterStat}</td>
                  <td>{voter.voted}</td>
                  <td className="flex">
                    <Link
                      href={`/voters/edit/${voter.voterID}`}
                      className="btn btn-warning mx-2"
                    >
                      Edit
                    </Link>
                    <form action={deactivate}>
                      <input
                        type="hidden"
                        defaultValue={voter.voterID}
                        name="voterID"
                      ></input>
                      <button className="btn btn-error">Deactivate</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link href="/voters" className="btn btn-warning mt-5">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
