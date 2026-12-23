import { Measured } from "@/app/ui/measured";

export const metadata = { title: "Not found" };

// shown for unknown URLs and wherever a page calls notFound()
export default function NotFound() {
  return (
    <main className="on-blueprint">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-11 pb-15">
        <Measured />
      </div>
    </main>
  );
}
