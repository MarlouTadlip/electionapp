import { getOne } from "@/actions/positions";
import PositionsAddEditForm from "@/components/PositionsAddEditForm";
import React from "react";

const page = async ({ params }: { params: { id: number } }) => {
  const { id } = await params;
  const position = await getOne(id);
  return (
    <div className="h-screen flex justify-center items-center">
      <PositionsAddEditForm position={position || undefined} />
    </div>
  );
};

export default page;
