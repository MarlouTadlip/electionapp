import { getOne } from "@/actions/voters";
import VotersAddEditForm from "@/components/VotersAddEditForm";

import React from "react";

const page = async ({ params }: { params: { id: number } }) => {
  const { id } = await params;
  const voter = await getOne(id);
  return (
    <div className="h-screen flex justify-center items-center">
      <VotersAddEditForm voter={voter || undefined} />
    </div>
  );
};

export default page;
