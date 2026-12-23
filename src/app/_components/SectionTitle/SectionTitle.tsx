export default function SectionTitle({
  first,
  highlight,
}: {
  first: string;
  highlight: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-8 w-1.5 shrink-0 rounded-full bg-linear-to-b from-[#00BC7D] to-[#007A55]" />
      <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
        {first} <span className="text-[#009966]">{highlight}</span>
      </h2>
    </div>
  );
}
