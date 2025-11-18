import Link from "next/link";

const page = () => {
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="card bg-base-200">
        <div className="card-body text-3xl">
          <div className="text-3xl m-5">DASHBOARD</div>
          <Link
            href="/dashboard/vote"
            className="flex items-center justify-center btn btn-primary mx-2"
          >
            Vote Now
          </Link>
          <Link
            href="/dashboard/results"
            className="flex items-center justify-center btn btn-secondary mx-2"
          >
            Results
          </Link>

          <Link href="/dashboard/winners" className=" btn btn-error mx-2">
            Winners
          </Link>
          <Link href="/" className="btn btn-warning mt-5">
            LogOut
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
