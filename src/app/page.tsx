import { redirect } from "next/navigation";
import { LOCALIZED_SLUGS } from "@/data/translations";

export default async function HomePage() {
  redirect(`/en/${LOCALIZED_SLUGS.en}`);
}
