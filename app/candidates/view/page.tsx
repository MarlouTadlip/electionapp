import { deactivate, getAll } from "@/actions/candidates";
import Link from "next/link";

const page = async () => {
  const candidates = await getAll();

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="card bg-base-200">
        <div className="text-3xl text-center m-5">CANDIDATES MANAGEMENT</div>
        <div className="card-body">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Middle Name</th>
                <th>Last Name</th>
                <th>Position</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((candidate) => (
                <tr key={candidate.candID}>
                  <td>{candidate.candID}</td>
                  <td>{candidate.candFName}</td>
                  <td>{candidate.candMName}</td>
                  <td>{candidate.candLName}</td>
                  <td>{candidate.positions?.posName}</td>
                  <td>{candidate.candStat}</td>
                  <td className="flex">
                    <Link
                      href={`/candidates/edit/${candidate.candID}`}
                      className="btn btn-warning mx-2"
                    >
                      Edit
                    </Link>
                    <form action={deactivate}>
                      <input
                        type="hidden"
                        defaultValue={candidate.posID}
                        name="posID"
                      ></input>
                      <button className="btn btn-error">Deactivate</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link href="/candidates" className="btn btn-warning mt-5">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
