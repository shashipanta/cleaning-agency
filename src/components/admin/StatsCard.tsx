interface StatsCardProps {
  title: string;
  value: number;
}

export function StatsCard({ title, value }: StatsCardProps) {
  return (
    <div className="p-4 border rounded-lg shadow-sm bg-white">
      <h2 className="text-sm font-medium text-gray-500">{title}</h2>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}
