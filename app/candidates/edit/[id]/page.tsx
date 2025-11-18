import { getOne } from "@/actions/candidates";
import CandidatesAddEditForm from "@/components/CandidatesAddEditForm";

const page = async ({ params }: { params: { id: number } }) => {
  const { id } = await params;
  const candidate = await getOne(id);
  return (
    <div className="h-screen flex justify-center items-center">
      <CandidatesAddEditForm candidate={candidate || undefined} />
    </div>
  );
};

export default page;
