import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Brain, Calculator, Atom, Upload, BarChart3 } from "lucide-react";

export default function ZerdeAIWebsite() {
  const [problem, setProblem] = useState("");
  const [response, setResponse] = useState("");
  const [subject, setSubject] = useState("math");
  const [level, setLevel] = useState("basic");

  const fakeAIEngine = (text, subject, level) => {
    let base = "📌 Есеп талданды.\n";

    if (subject === "math") {
      base += "📐 Математикалық модель құрылды.\n";
    } else {
      base += "⚛️ Физикалық заң анықталды.\n";
    }

    if (level === "basic") {
      base += "🟢 Жеңіл деңгейде түсіндірілді.\n";
    } else if (level === "medium") {
      base += "🟡 Орта деңгейде формула арқылы шығарылды.\n";
    } else {
      base += "🔴 Күрделі талдау жасалып, толық шешім көрсетілді.\n";
    }

    base += "\n✅ Қорытынды жауап дайын.\n\n(Бұл демо AI. Болашақта OpenAI API немесе басқа модель қосуға болады.)";

    return base;
  };

  const handleSolve = () => {
    if (!problem) {
      setResponse("Есеп енгізіңіз...");
      return;
    }

    const result = fakeAIEngine(problem, subject, level);
    setResponse(result);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-bold text-indigo-700 mb-3">
          Zerde AI – Ақылды есеп көмекшісі
        </h1>
        <p className="text-lg text-gray-600">
          Қазақ тіліндегі математика және физикаға арналған жасанды интеллект платформасы
        </p>
      </motion.div>

      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <FeatureCard icon={<Calculator size={40} />} title="Математика" desc="Алгебра, геометрия, теңдеулер" />
        <FeatureCard icon={<Atom size={40} />} title="Физика" desc="Механика, оптика, электр" />
        <FeatureCard icon={<Brain size={40} />} title="AI Талдау" desc="Қадамдық түсіндіру" />
        <FeatureCard icon={<BarChart3 size={40} />} title="Аналитика" desc="Оқушы прогресін бақылау" />
      </div>

      <Card className="rounded-2xl shadow-xl max-w-4xl mx-auto">
        <CardContent className="p-6">
          <h2 className="text-2xl font-semibold mb-4 text-center">
            Есеп енгізіңіз
          </h2>

          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <Select onValueChange={setSubject} defaultValue="math">
              <SelectTrigger>
                <SelectValue placeholder="Пән таңдаңыз" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="math">Математика</SelectItem>
                <SelectItem value="physics">Физика</SelectItem>
              </SelectContent>
            </Select>

            <Select onValueChange={setLevel} defaultValue="basic">
              <SelectTrigger>
                <SelectValue placeholder="Деңгей" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="basic">Жеңіл</SelectItem>
                <SelectItem value="medium">Орта</SelectItem>
                <SelectItem value="hard">Күрделі</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" className="flex gap-2">
              <Upload size={18} /> Фото жүктеу (Демо)
            </Button>
          </div>

          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Мысалы: 2x + 5 = 15 теңдеуін шешіңіз"
            className="w-full p-3 border rounded-xl mb-4"
            rows={4}
          />

          <div className="text-center">
            <Button onClick={handleSolve} className="rounded-2xl px-8 py-2">
              Шешу
            </Button>
          </div>

          {response && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 bg-indigo-50 p-4 rounded-xl whitespace-pre-line"
            >
              {response}
            </motion.div>
          )}
        </CardContent>
      </Card>

      <footer className="text-center mt-12 text-gray-500">
        © 2026 Zerde AI | "Түсінген есеп – жеңген есеп"
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <Card className="rounded-2xl shadow-lg">
      <CardContent className="p-6 text-center">
        <div className="mx-auto mb-4">{icon}</div>
        <h2 className="text-xl font-semibold mb-2">{title}</h2>
        <p className="text-gray-600">{desc}</p>
      </CardContent>
    </Card>
  );
}
