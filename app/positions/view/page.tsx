import { deactivate, getAll } from "@/actions/positions";
import { Positions } from "@prisma/client";
import Link from "next/link";
import React from "react";

const page = async () => {
  const positions: Positions[] = await getAll();
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="card bg-base-200">
        <div className="text-3xl text-center m-5">POSITIONS MANAGEMENT</div>
        <div className="card-body">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Number</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((position: Positions) => (
                <tr key={position.posID}>
                  <td>{position.posID}</td>
                  <td>{position.posName}</td>
                  <td>{position.numOfPositions}</td>
                  <td>{position.posStat}</td>
                  <td className="flex">
                    <Link
                      href={`/positions/edit/${position.posID}`}
                      className="btn btn-warning mx-2"
                    >
                      Edit
                    </Link>
                    <form action={deactivate}>
                      <input
                        type="hidden"
                        defaultValue={position.posID}
                        name="posID"
                      ></input>
                      <button className="btn btn-error">Deactivate</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link href="/positions" className="btn btn-warning mt-5">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
