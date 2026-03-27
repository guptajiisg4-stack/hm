import { sampleFoods } from "../../data/sampleFoods";
import { MealLogger } from "../../components/MealLogger";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Mon", calories: 1800 },
  { day: "Tue", calories: 1950 },
  { day: "Wed", calories: 1750 },
  { day: "Thu", calories: 2100 },
  { day: "Fri", calories: 1900 },
  { day: "Sat", calories: 2050 },
  { day: "Sun", calories: 1850 },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white px-4 py-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-orange-600">Namaste Fit</p>
          <h1 className="text-2xl font-bold text-slate-800">Indian Nutrition Dashboard</h1>
          <p className="text-sm text-slate-600">
            AI meal coaching for ghar ka khana, regional foods, and Indian goals.
          </p>
        </header>

        <section className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold text-slate-800">Weekly calories</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="calories" fill="#f97316" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <MealLogger foods={sampleFoods} />
      </div>
    </main>
  );
}
