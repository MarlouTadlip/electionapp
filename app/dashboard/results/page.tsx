import { prisma } from "@/lib/prisma";
import Link from "next/link";
export default async function ResultsPage() {
  // Get all candidates grouped by positions
  const positions = await prisma.positions.findMany({
    where: { posStat: "Active" },
    include: { candidates: { include: { votes: true } } },
  });

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="card bg-base-200">
        <div className="card-body">
          <h1 className="text-3xl m-5 text-center">Election Results</h1>

          {positions.map((pos) => {
            const totalVotes = pos.candidates.reduce(
              (sum, cand) => sum + cand.votes.length,
              0
            );

            return (
              <div key={pos.posID} className="mb-10">
                <h2 className="text-2xl font-bold mb-3">{pos.posName}</h2>

                <table className="table table-zebra w-full">
                  <thead>
                    <tr>
                      <th>Candidate</th>
                      <th>Total Votes</th>
                      <th>Voting %</th>
                    </tr>
                  </thead>

                  <tbody>
                    {pos.candidates.map((cand) => {
                      const voteCount = cand.votes.length;
                      const percentage = totalVotes
                        ? ((voteCount / totalVotes) * 100).toFixed(2)
                        : "0.00";

                      return (
                        <tr key={cand.candID}>
                          <td>
                            {cand.candFName} {cand.candMName} {cand.candLName}
                          </td>
                          <td>{voteCount}</td>
                          <td>{percentage}%</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            );
          })}
          <Link href="/dashboard" className="btn btn-warning mt-5">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}
