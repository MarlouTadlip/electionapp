import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function WinnersPage() {
  const positions = await prisma.positions.findMany({
    include: {
      candidates: {
        include: {
          votes: true,
        },
      },
    },
  });

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="card bg-base-200">
        <div className="card-body">
          <h1 className="text-3xl m-5 text-center">Election Winners</h1>

          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Elective Position</th>
                <th>Winner</th>
                <th>Total Votes</th>
              </tr>
            </thead>

            <tbody>
              {positions.map((pos) => {
                const ranked = pos.candidates
                  .map((c) => ({
                    name: `${c.candFName} ${c.candLName}`,
                    votes: c.votes.length,
                  }))
                  .sort((a, b) => b.votes - a.votes);

                const winners = ranked.slice(0, pos.numOfPositions);

                return winners.map((winner, index) => (
                  <tr key={`${pos.posID}-${index}`}>
                    <td>{pos.posName}</td>
                    <td>{winner.name}</td>
                    <td>{winner.votes}</td>
                  </tr>
                ));
              })}
            </tbody>
          </table>
          <Link href="/dashboard" className="btn btn-warning mt-5">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
}
