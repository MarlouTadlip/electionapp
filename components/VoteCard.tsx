"use client";
import Link from "next/link";

const VoteCard = () => {
  const id = localStorage.getItem("voterID");
  return (
    <div className="card bg-base-200">
      <div className="card-body text-3xl">
        <div className="text-3xl m-5">VOTING SYSTEM</div>
        <Link
          href="/dashboard/vote/add"
          className="flex items-center justify-center btn btn-primary mx-2"
        >
          Vote A Candidate
        </Link>
        <Link
          href={`/dashboard/vote/view/${id}`}
          className="flex items-center justify-center btn btn-secondary mx-2"
        >
          View Votes
        </Link>

        <Link href="/dashboard" className="btn btn-warning mt-5">
          Back
        </Link>
      </div>
    </div>
  );
};

export default VoteCard;
