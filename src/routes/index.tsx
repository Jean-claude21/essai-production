import { createFileRoute } from '@tanstack/react-router';
import { WaterCount } from '@/features/water/WaterCount.tsx';

export const Route = createFileRoute('/')({ component: WaterCount });
