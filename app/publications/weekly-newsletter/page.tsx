import { redirect } from "next/navigation";

export default function LegacyNewsletterRedirect() {
  redirect("/publications/medium-blog");
}
