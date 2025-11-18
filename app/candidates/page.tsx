import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="card bg-base-200">
        <div className="text-3xl text-center m-5">CANDIDATES MANAGEMENT</div>
        <div className="card-body">
          <Link href="/candidates/add" className="btn btn-primary mx-2">
            Add
          </Link>
          <Link href="/candidates/view" className="btn btn-accent mx-2">
            View
          </Link>
          <Link href="/" className="btn btn-warning mt-5">
            Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
