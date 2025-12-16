import { Pie, PieChart } from "recharts";

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useTeacherStatistic } from "../../service/query/useTeacherStatistic";
import { Spinner } from "@/components/ui/spinner";
import React from "react";

export function TeacherStatistic() {
  const { data, isLoading } = useTeacherStatistic();

  const chartConfig = React.useMemo(() => {
    const config: ChartConfig = {
      groups: {
        label: "Groups",
      },
    };
    data?.data?.forEach((item) => {
      config[item.teacherName] = {
        label: item.teacherName,
        color: item.colorClass,
      };
    });
    return config;
  }, [data]);

  const chartData2 = React.useMemo(() => {
    return data?.data?.map((item) => ({
      teacher: item.teacherName,
      groups: Number(item.groupCount),
      fill: item.colorClass,
    })) || [];
  }, [data]);

  return (
    <div>
      {isLoading ? (
        <Spinner />
      ) : (
        <ChartContainer
          config={chartConfig}
          className="[&_.recharts-text]:fill-background mx-auto aspect-square"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="groups" />} />
            <Pie className="border" data={chartData2} dataKey="groups" />

            <ChartLegend
              content={<ChartLegendContent nameKey="teacher" />}
              className="flex flex-wrap gap-[30px]"
            />
          </PieChart>
        </ChartContainer>
      )}
    </div>
  );
}
