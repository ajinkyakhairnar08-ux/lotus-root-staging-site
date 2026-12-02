import BmxPage from "@/components/bmx/BmxPage";
import { bmxMetadata } from "@/lib/bmx/metadata";
import { getBmxPage } from "@/lib/bmx/pages";

const SLUG = "data-centre-bim-consultant";

export const metadata = bmxMetadata(SLUG);

export default function Page() {
  return <BmxPage page={getBmxPage(SLUG)} />;
}
