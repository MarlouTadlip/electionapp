import { getAllActive as getAllActiveC } from "@/actions/candidates";
import VoteAdd from "@/components/VoteAdd";
import { getAllActive } from "@/actions/positions";
const page = async () => {
  const candidates = await getAllActiveC();
  const positions = await getAllActive();
  return (
    <div className="h-screen flex justify-center items-center">
      <VoteAdd candidates={candidates} positions={positions} />
    </div>
  );
};

export default page;
