import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

import { addThousandSeparator } from "../util/util";

const CustomPieChart = ({
  data,
  label,
  totalAmount,
  colors,
  showTextAnchor,
}) => {
  return (
    <div className="w-full">
      <div className="h-85 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="amount"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="78%"
              minAngle={3}
              paddingAngle={0}
              stroke="#ffffff"
              strokeWidth={1}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name) => [
                `₹${addThousandSeparator(value)}`,
                name,
              ]}
            />

            <Legend
              verticalAlign="bottom"
              content={({ payload }) => (
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 pt-4">
                  {payload?.map((entry, index) => (
                    <div
                      key={`${entry.value}-${index}`}
                      className="flex items-center gap-2 whitespace-nowrap"
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: entry.color }}
                      />
                      <span className="text-sm font-medium text-gray-700">
                        {entry.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            />
          </PieChart>
        </ResponsiveContainer>

        {showTextAnchor && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-16 sm:pb-10">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-base font-bold text-gray-900">{totalAmount}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomPieChart;
