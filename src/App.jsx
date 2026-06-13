import { useState } from "react";

const meals = {
  breakfast: [
    { id: "B1", name: "Volumen Porridge", desc: "Haferflocken · Whey · Beeren · Flohsamenschalen", kcal: 650, protein: 55, emoji: "🥣" },
    { id: "B2", name: "Protein Bombe", desc: "4 Eier · Mozzarella Light · Tomaten", kcal: 550, protein: 60, emoji: "🍳" },
    { id: "B3", name: "Skyr Bowl", desc: "500g Skyr · Nüsse · Beeren · Geschmackspulver", kcal: 470, protein: 57, emoji: "🫙" },
  ],
  lunch: [
    { id: "M1", name: "Kartoffel-Hähnchen-Blech", desc: "500g Kartoffeln · 300g Hähnchen · Kaisergemüse", kcal: 780, protein: 83, emoji: "🍗" },
    { id: "M2", name: "Chicken Reis", desc: "100g Reis · 300g Hähnchen · Asia Gemüse", kcal: 760, protein: 80, emoji: "🍚" },
    { id: "M3", name: "Chicken Wraps", desc: "200g Hähnchenbrust · Proteinwraps · Skyr & Salat", kcal: 600, protein: 75, emoji: "🌯" },
  ],
  dinner: [
    { id: "A1", name: "Magerquark Crunch Bowl", desc: "300g Quark · Whey · Haferflocken · Nüsse · Beeren", kcal: 600, protein: 75, emoji: "🍶" },
    { id: "A2", name: "Hähnchen-Reis-Volumenplatte", desc: "200g Hähnchen · 60g Reis · 150g Brokkoli", kcal: 600, protein: 75, emoji: "🥦" },
    { id: "A3", name: "Steak mit Gemüse", desc: "250g Rindersteak · 300g Kaisergemüse", kcal: 600, protein: 60, emoji: "🥩" },
  ],
};

const trainingDays = { 1: "Laufen 🏃", 2: "Kraft 💪", 3: null, 4: "Laufen 🏃", 5: "Kraft 💪", 6: null, 0: null };
// 0=So,1=Mo,2=Di,3=Mi,4=Do,5=Fr,6=Sa

// Pre-build 28-day plan (4 weeks)
function buildPlan() {
  const bSeq = ["B1","B2","B3","B1","B2","B3","B1"];
  const mSeq = ["M1","M2","M3","M1","M2","M3","M1"];
  const aSeq = ["A1","A2","A3","A1","A2","A3","A1"];
  const days = [];
  // Start from Monday June 16 2026 for reference, but we just label Week 1-4 Day 1-7
  const weekdays = ["Mo","Di","Mi","Do","Fr","Sa","So"];
  const dayOfWeek = [1,2,3,4,5,6,0]; // JS day codes
  for (let i = 0; i < 28; i++) {
    const dow = dayOfWeek[i % 7];
    const b = bSeq[i % bSeq.length];
    const m = mSeq[i % mSeq.length];
    const a = aSeq[i % aSeq.length];
    const bf = meals.breakfast.find(x => x.id === b);
    const lf = meals.lunch.find(x => x.id === m);
    const df = meals.dinner.find(x => x.id === a);
    const totalKcal = bf.kcal + lf.kcal + df.kcal + 20; // ~20kcal creatine minimal
    const totalProtein = bf.protein + lf.protein + df.protein;
    days.push({
      dayNum: i + 1,
      week: Math.floor(i / 7) + 1,
      dayOfWeek: weekdays[i % 7],
      dow,
      training: trainingDays[dow],
      breakfast: b,
      lunch: m,
      dinner: a,
      totalKcal,
      totalProtein,
    });
  }
  return days;
}

const plan = buildPlan();

const mealById = {};
[...meals.breakfast, ...meals.lunch, ...meals.dinner].forEach(m => { mealById[m.id] = m; });

const WEEKS = [1,2,3,4];

const TAG_COLORS = {
  "Laufen 🏃": "#3b82f6",
  "Kraft 💪": "#f59e0b",
};

export default function NutritionPlan() {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [selectedDay, setSelectedDay] = useState(null);

  const weekDays = plan.filter(d => d.week === selectedWeek);
  const selectedDayData = selectedDay !== null ? plan.find(d => d.dayNum === selectedDay) : null;

  const avgKcal = Math.round(weekDays.reduce((s,d) => s + d.totalKcal, 0) / 7);
  const avgProtein = Math.round(weekDays.reduce((s,d) => s + d.totalProtein, 0) / 7);

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: "#0f1117", minHeight: "100vh", color: "#e8eaf0", padding: "0 0 40px" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1a1d27 0%, #12151e 100%)", borderBottom: "1px solid #1e2233", padding: "28px 24px 20px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
            <span style={{ fontSize: 28 }}>🏋️</span>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: "-0.5px", color: "#fff" }}>
              Monats-Ernährungsplan
            </h1>
          </div>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "#6b7280" }}>
            1.75m · 78kg · Muskelaufbau + Fettabbau · 4g Kreatin täglich
          </p>
          {/* Stats */}
          <div style={{ display: "flex", gap: 20, marginTop: 16 }}>
            <Stat label="Ø Kalorien" value={`${avgKcal} kcal`} color="#a78bfa" />
            <Stat label="Ø Protein" value={`${avgProtein}g`} color="#34d399" />
            <Stat label="Krafttraining" value="Di / Fr" color="#f59e0b" />
            <Stat label="Laufen" value="Mo / Do" color="#3b82f6" />
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 16px" }}>
        {/* Week selector */}
        <div style={{ display: "flex", gap: 8, marginTop: 20, marginBottom: 16 }}>
          {WEEKS.map(w => (
            <button key={w} onClick={() => { setSelectedWeek(w); setSelectedDay(null); }}
              style={{
                flex: 1, padding: "9px 0", borderRadius: 10, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13,
                background: selectedWeek === w ? "#6d28d9" : "#1a1d27",
                color: selectedWeek === w ? "#fff" : "#6b7280",
                transition: "all 0.15s",
              }}>
              Woche {w}
            </button>
          ))}
        </div>

        {/* Day cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {weekDays.map(day => {
            const bf = mealById[day.breakfast];
            const lf = mealById[day.lunch];
            const df = mealById[day.dinner];
            const isSelected = selectedDay === day.dayNum;
            return (
              <div key={day.dayNum} onClick={() => setSelectedDay(isSelected ? null : day.dayNum)}
                style={{
                  background: isSelected ? "#1e1b4b" : "#13151f",
                  border: `1.5px solid ${isSelected ? "#6d28d9" : "#1e2233"}`,
                  borderRadius: 14, padding: "14px", cursor: "pointer",
                  transition: "all 0.15s",
                }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", textTransform: "uppercase", letterSpacing: 1 }}>
                      Tag {day.dayNum}
                    </span>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#e8eaf0" }}>{day.dayOfWeek}</div>
                  </div>
                  {day.training && (
                    <span style={{
                      fontSize: 10, fontWeight: 700, padding: "3px 7px", borderRadius: 6,
                      background: TAG_COLORS[day.training] + "22",
                      color: TAG_COLORS[day.training],
                      border: `1px solid ${TAG_COLORS[day.training]}44`,
                    }}>{day.training}</span>
                  )}
                  {!day.training && (
                    <span style={{ fontSize: 10, color: "#374151", border: "1px solid #1e2233", padding: "3px 7px", borderRadius: 6 }}>Rest</span>
                  )}
                </div>
                {/* Meal pills */}
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <MealPill meal={bf} type="Frühstück" />
                  <MealPill meal={lf} type="Mittag" />
                  <MealPill meal={df} type="Abend" />
                </div>
                {/* Macros */}
                <div style={{ display: "flex", gap: 10, marginTop: 10, paddingTop: 10, borderTop: "1px solid #1e2233" }}>
                  <span style={{ fontSize: 12, color: "#a78bfa", fontWeight: 700 }}>{day.totalKcal} kcal</span>
                  <span style={{ fontSize: 12, color: "#34d399", fontWeight: 700 }}>{day.totalProtein}g Eiweiß</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail panel */}
        {selectedDayData && (
          <DetailPanel day={selectedDayData} onClose={() => setSelectedDay(null)} />
        )}

        {/* Weekly summary */}
        <WeeklySummary days={weekDays} />

        {/* Supplements */}
        <div style={{ marginTop: 20, background: "#13151f", borderRadius: 14, padding: 16, border: "1px solid #1e2233" }}>
          <h3 style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, color: "#e8eaf0" }}>💊 Supplements & Hinweise</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <SupNote icon="⚡" title="Kreatin" text="4g täglich, täglich zur selben Zeit" />
            <SupNote icon="🥛" title="Protein Shake" text="Bei Bedarf, v.a. nach Krafttraining" />
            <SupNote icon="💧" title="Hydration" text="Mind. 2.5–3L Wasser täglich" />
            <SupNote icon="🎯" title="Kalorienziel" text="~1'950–2'050 kcal für Recomp" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, color }) {
  return (
    <div style={{ background: "#1a1d27", borderRadius: 10, padding: "8px 12px", flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 10, color: "#6b7280", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 700, color }}>{value}</div>
    </div>
  );
}

function MealPill({ meal, type }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ fontSize: 13 }}>{meal.emoji}</span>
      <div style={{ minWidth: 0 }}>
        <span style={{ fontSize: 10, color: "#4b5563", fontWeight: 600 }}>{type}: </span>
        <span style={{ fontSize: 11, color: "#9ca3af", fontWeight: 500 }}>{meal.name}</span>
      </div>
    </div>
  );
}

function DetailPanel({ day, onClose }) {
  const bf = mealById[day.breakfast];
  const lf = mealById[day.lunch];
  const df = mealById[day.dinner];

  return (
    <div style={{ marginTop: 12, background: "#1e1b4b", borderRadius: 16, padding: 20, border: "1.5px solid #6d28d9" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div>
          <span style={{ fontSize: 12, color: "#7c3aed", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>
            Tag {day.dayNum} – {day.dayOfWeek}
          </span>
          {day.training && <span style={{ marginLeft: 8, fontSize: 12, color: TAG_COLORS[day.training], fontWeight: 600 }}>{day.training}</span>}
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", color: "#6b7280", cursor: "pointer", fontSize: 18, lineHeight: 1 }}>×</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <DetailMeal label="🌅 Frühstück" meal={bf} />
        <DetailMeal label="☀️ Mittagessen" meal={lf} />
        <DetailMeal label="🌙 Abendessen" meal={df} />
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 16, paddingTop: 14, borderTop: "1px solid #312e81" }}>
        <MacroChip label="Kalorien" value={`${day.totalKcal} kcal`} color="#a78bfa" />
        <MacroChip label="Eiweiß" value={`${day.totalProtein}g`} color="#34d399" />
        <MacroChip label="Kreatin" value="4g" color="#fb923c" />
      </div>
    </div>
  );
}

function DetailMeal({ label, meal }) {
  return (
    <div style={{ background: "#13151f", borderRadius: 12, padding: "12px 14px", border: "1px solid #1e2233" }}>
      <div style={{ fontSize: 11, color: "#6b7280", fontWeight: 700, marginBottom: 4 }}>{label}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#e8eaf0" }}>{meal.emoji} {meal.name}</div>
          <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{meal.desc}</div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#a78bfa" }}>{meal.kcal} kcal</div>
          <div style={{ fontSize: 11, color: "#34d399" }}>{meal.protein}g Eiweiß</div>
        </div>
      </div>
    </div>
  );
}

function MacroChip({ label, value, color }) {
  return (
    <div style={{ flex: 1, textAlign: "center", background: color + "15", borderRadius: 10, padding: "8px 4px", border: `1px solid ${color}30` }}>
      <div style={{ fontSize: 10, color: "#6b7280", fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 800, color }}>{value}</div>
    </div>
  );
}

function WeeklySummary({ days }) {
  const totalKcal = days.reduce((s, d) => s + d.totalKcal, 0);
  const totalProtein = days.reduce((s, d) => s + d.totalProtein, 0);
  const trainingCount = days.filter(d => d.training).length;

  return (
    <div style={{ marginTop: 14, background: "#13151f", borderRadius: 14, padding: "14px 16px", border: "1px solid #1e2233" }}>
      <h3 style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 700, color: "#6b7280", textTransform: "uppercase", letterSpacing: 1 }}>
        Wochenübersicht
      </h3>
      <div style={{ display: "flex", gap: 10 }}>
        <MacroChip label="Ges. Kalorien" value={`${totalKcal.toLocaleString()}`} color="#a78bfa" />
        <MacroChip label="Ges. Eiweiß" value={`${totalProtein}g`} color="#34d399" />
        <MacroChip label="Trainingstage" value={`${trainingCount}x`} color="#f59e0b" />
      </div>
    </div>
  );
}

function SupNote({ icon, title, text }) {
  return (
    <div style={{ background: "#0f1117", borderRadius: 10, padding: "10px 12px", border: "1px solid #1e2233" }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#e8eaf0", marginBottom: 2 }}>{icon} {title}</div>
      <div style={{ fontSize: 11, color: "#6b7280" }}>{text}</div>
    </div>
  );
}
