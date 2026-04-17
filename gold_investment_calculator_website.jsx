"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function Page() {
  const [investment, setInvestment] = useState(10000);
  const [growth, setGrowth] = useState(2);
  const [weeks, setWeeks] = useState(4);
  const [fees, setFees] = useState(1);
  const [spread, setSpread] = useState(1.5);

  const [result, setResult] = useState(null);
  const [data, setData] = useState([]);
  const [goldPrice, setGoldPrice] = useState(4700);

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const res = await fetch("https://api.metals.live/v1/spot/gold");
        const json = await res.json();
        const apiPrice = json?.[0]?.price;
        if (apiPrice) setGoldPrice(apiPrice);
      } catch {}
    };
    fetchPrice();
  }, []);

  const calculate = () => {
    let value = investment;
    let chart = [];

    for (let i = 1; i <= weeks; i++) {
      value = value * (1 + growth / 100) * (1 - (fees + spread) / 100);
      chart.push({ week: `Week ${i}`, value: Math.round(value) });
    }

    setResult(value);
    setData(chart);
  };

  const profit = result ? result - investment : 0;

  const scrollToCalc = () => {
    document.getElementById("calc")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-yellow-950 text-white">

      {/* HERO (AD STYLE) */}
      <div className="text-center py-16 px-4">
        <h1 className="text-5xl font-bold">
          Gold Profit Calculator
        </h1>
        <p className="text-yellow-400 mt-3 text-lg">
          Simulate real gold returns in seconds
        </p>

        <div className="mt-4 text-sm text-white/70">
          Live gold price: <b className="text-yellow-300">${Math.round(goldPrice)}</b>
        </div>

        <Button onClick={scrollToCalc} className="mt-6 bg-yellow-500 text-black px-6 py-3 text-lg">
          Start Simulation
        </Button>

        <div className="mt-6 flex justify-center gap-6 text-sm text-white/60">
          <span>⚡ Instant results</span>
          <span>📊 Realistic simulation</span>
          <span>💰 No signup required</span>
        </div>
      </div>

      {/* TRUST STRIP */}
      <div className="text-center text-white/50 text-xs pb-8">
        Used by traders & investors worldwide
      </div>

      {/* MAIN */}
      <div id="calc" className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6 items-center">

        {/* LEFT IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1610375229631-3e5e91c6c2d3"
          className="hidden md:block rounded-2xl object-cover h-full opacity-80"
        />

        {/* CALCULATOR */}
        <Card className="bg-white/10 text-white backdrop-blur-xl border border-white/10">
          <CardContent className="p-6 space-y-6">

            <div>
              <p>Investment: <b>${investment}</b></p>
              <Slider value={[investment]} min={1000} max={100000} step={500} onValueChange={(v) => setInvestment(v[0])} />
            </div>

            <div>
              <p>Weekly growth: <b>{growth}%</b></p>
              <Slider value={[growth]} min={0.1} max={10} step={0.1} onValueChange={(v) => setGrowth(v[0])} />
            </div>

            <div>
              <p>Weeks: <b>{weeks}</b></p>
              <Slider value={[weeks]} min={1} max={4} step={1} onValueChange={(v) => setWeeks(v[0])} />
            </div>

            <div>
              <p>Fees: <b>{fees}%</b></p>
              <Slider value={[fees]} min={0} max={5} step={0.1} onValueChange={(v) => setFees(v[0])} />
            </div>

            <div>
              <p>Spread: <b>{spread}%</b></p>
              <Slider value={[spread]} min={0} max={5} step={0.1} onValueChange={(v) => setSpread(v[0])} />
            </div>

            <Button onClick={calculate} className="w-full bg-yellow-500 text-black text-lg py-6">
              Calculate Profit
            </Button>

            {result !== null && (
              <div className="text-center space-y-1">
                <div className="text-white/60">Final value</div>
                <div className="text-3xl text-yellow-300 font-bold">
                  ${Math.round(result)}
                </div>
                <div className="text-green-400">
                  Profit: +${Math.round(profit)}
                </div>
              </div>
            )}

          </CardContent>
        </Card>

        {/* RIGHT IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1605792657660-596af9009e82"
          className="hidden md:block rounded-2xl object-cover h-full opacity-80"
        />

      </div>

      {/* CHART */}
      {data.length > 0 && (
        <div className="max-w-4xl mx-auto mt-10 px-6">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey="week" stroke="#fff" />
              <YAxis stroke="#fff" />
              <Tooltip />
              <Line dataKey="value" stroke="#facc15" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* FLOATING CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/10 p-4 flex justify-center">
        <Button onClick={scrollToCalc} className="bg-yellow-500 text-black px-10">
          Try Calculator Now
        </Button>
      </div>

    </div>
  );
}
