import { BaseZeroClient } from "@/components/BaseZeroClient";
import { getAllCards } from "@/lib/cards";

export default function HomePage() {
  const cards = getAllCards();
  return <BaseZeroClient cards={cards} />;
}
