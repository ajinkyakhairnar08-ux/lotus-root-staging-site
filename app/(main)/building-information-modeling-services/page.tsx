import BmxPage from "@/components/bmx/BmxPage";
import { bmxMetadata } from "@/lib/bmx/metadata";
import { getBmxPage } from "@/lib/bmx/pages";

const SLUG = "building-information-modeling-services";

export const metadata = bmxMetadata(SLUG);

export default function Page() {
  return <BmxPage page={getBmxPage(SLUG)} />;
}
