import Link from "next/link";

const page = () => {
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="card bg-base-200">
        <div className="card-body text-3xl">
          <div className="text-3xl">ELECTION SYSTEM</div>
          <div className="text-lg text-center mt-5">VOTERS</div>
          <Link
            href="/signin"
            className="flex items-center justify-center btn btn-primary mx-2"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="flex items-center justify-center btn btn-secondary mx-2"
          >
            Sign Up
          </Link>
          <div className="text-lg text-center mt-5">MANAGEMENT</div>
          <Link href="/positions" className=" btn btn-accent mx-2">
            Positions
          </Link>
          <Link href="/candidates" className=" btn btn-warning mx-2">
            Candidates
          </Link>
          <Link href="/voters" className=" btn btn-error mx-2">
            Voters
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
