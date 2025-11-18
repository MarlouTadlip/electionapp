import { getOne } from "@/actions/voters";
import { vote, votesPerVoters } from "@/actions/votes";
import Link from "next/link";

const page = async ({ params }: { params: { id: number } }) => {
  const { id } = await params;
  const votes = await votesPerVoters(Number(id));
  const voter = await getOne(Number(id));
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="card bg-base-200">
        <div className="text-3xl text-center m-5">VOTES</div>
        <div className="card-body">
          <table className="table">
            <thead>
              <tr>
                <th>Position</th>
                <th>Candidate</th>
              </tr>
            </thead>
            <tbody>
              {votes.map((vote) => (
                <tr key={vote.voteID}>
                  <td>{vote.positions.posName}</td>
                  <td>
                    {vote.candidates.candFName} {vote.candidates.candMName}{" "}
                    {vote.candidates.candLName}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <form action={vote}>
            <input type="hidden" name="voterID" value={id}></input>
            <button
              type="submit"
              className="btn btn-info mt-2 btn-block"
              disabled={voter?.voted == "Yes"}
            >
              {voter?.voted == "Yes" ? "Already Voted" : "Submit Vote"}
            </button>
          </form>
          <Link href="/dashboard/vote" className="btn btn-warning mt-3">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
