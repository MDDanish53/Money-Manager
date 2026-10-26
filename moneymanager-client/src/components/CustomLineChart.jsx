import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;

  const data = payload[0].payload;

  return (
    <div className="min-w-[135px] rounded-xl border border-gray-200 bg-white p-3 shadow-lg">
      <p className="mb-2 text-sm font-bold text-gray-800">{data.month}</p>

      <div className="mb-2 border-t border-gray-200" />

      <p className="text-sm font-bold text-gray-800">
        Total:{" "}
        <span className="text-purple-700">
          ₹{data.totalAmount.toLocaleString("en-IN")}
        </span>
      </p>

      <div className="my-2 border-t border-gray-200" />

      <p className="mb-1 text-xs font-semibold text-gray-600">Details:</p>

      {data.items?.map((item, index) => (
        <div
          key={item.id ?? index}
          className="flex items-start justify-between gap-4 text-xs text-gray-700"
        >
          <span>{item.name || item.categoryName}</span>
          <span className="font-medium whitespace-nowrap">
            ₹{Number(item.amount).toLocaleString("en-IN")}
          </span>
        </div>
      ))}
    </div>
  );
};

const CustomLineChart = ({ data = [] }) => {
  return (
    <div className="h-[220px] sm:h-[380px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 20, right: 5, left: 0, bottom: 20 }}
        >
          <defs>
            <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid vertical={false} stroke="transparent" />

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#525252", fontSize: 11 }}
            dy={12}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#525252", fontSize: 11 }}
            tickFormatter={(value) => value.toLocaleString("en-IN")}
            width={55}
            domain={[0, "auto"]}
            tickCount={5}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              stroke: "#c4c4c4",
              strokeWidth: 1,
            }}
          />

          <Area
            type="monotone"
            dataKey="totalAmount"
            stroke="#7546ed"
            strokeWidth={3}
            fill="url(#incomeGradient)"
            dot={{
              r: 4,
              fill: "#7546ed",
              stroke: "#a78bfa",
              strokeWidth: 3,
            }}
            activeDot={{
              r: 5,
              fill: "#7546ed",
              stroke: "#c4b5fd",
              strokeWidth: 3,
            }}
            animationDuration={800}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomLineChart;
