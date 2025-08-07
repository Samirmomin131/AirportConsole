interface StatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  iconColor: string;
}

export default function StatsCard({ title, value, icon, iconColor }: StatsCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-slate-200">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <i className={`${icon} ${iconColor} text-2xl`}></i>
        </div>
        <div className="ml-5 w-0 flex-1">
          <dl>
            <dt className="text-sm font-medium text-slate-600 truncate">{title}</dt>
            <dd className="text-2xl font-bold text-slate-900">{value}</dd>
          </dl>
        </div>
      </div>
    </div>
  );
}
