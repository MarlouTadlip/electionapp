import SignIn from "@/components/SignIn";
import React from "react";

const page = () => {
  return (
    <div className="h-screen flex justify-center items-center">
      <div className="card bg-base-200">
        <SignIn />
      </div>
    </div>
  );
};

export default page;
