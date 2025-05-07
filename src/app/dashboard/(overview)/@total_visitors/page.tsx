import { delay } from '@/constants/mock-api';
import { ChartAreaInteractive } from '@/features/overview/components/total-visitors';

export default async function TotalVisitors() {
  await await delay(2000);
  return <ChartAreaInteractive />;
}
