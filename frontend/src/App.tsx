import { useState } from "react";
import {Play,Sparkles,RotateCcw,Code2,} from "lucide-react";

import CodeEditor from "./components/CodeEditor";
import InputPanel from "./components/InputPanel";
import OutputPanel from "./components/OutputPanel";

import { runCode, fixCode } from "./services/api";
import type { ExecutionResult } from "./types";

const starterCode = `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int a = sc.nextInt();
        int b = sc.nextInt();

        System.out.println(a + b);

        sc.close();
    }
}`;

function App() {
  const [code, setCode] = useState(starterCode);
  const [input, setInput] = useState("10 20");

  const [result, setResult] =
    useState<ExecutionResult | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiExplanation, setAiExplanation] = useState("");

  const handleRun = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    setAiExplanation("");

    try {
      const data = await runCode(code, input);
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAIFix = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    setAiExplanation("");

    try {
      const data = await fixCode(code, input);

      setCode(data.code);
      setResult(data.execution);

      setAiExplanation(
        `${data.explanation}\n\nAttempts: ${data.attempts}\nStatus: ${data.status}`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "AI debugging failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCode(starterCode);
    setInput("");
    setResult(null);
    setError(null);
    setAiExplanation("");
  };

  return (
    <div className="min-h-screen bg-[#0f1117] text-gray-200 flex flex-col">

      {/* Navbar */}
      <header className="h-16 px-6 md:px-8 bg-[#171a23] border-b border-gray-800 flex items-center justify-between">

        <div className="flex items-center gap-2.5 text-indigo-400">
          <Code2 size={25} />
          <span className="text-2xl font-bold tracking-tight">
            codico
          </span>
        </div>

        <span className="bg-[#252b3b] text-indigo-300 text-xs px-3 py-2 rounded-md">
          Java 21
        </span>

      </header>

      {/* Workspace */}
      <main className="flex-1 p-4 md:p-7 flex flex-col gap-6">

        {/* Editor section */}
        <section className="flex flex-col gap-4">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

            <div>
              <h2 className="text-xl font-semibold text-white">
                Code Editor
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Write, execute and debug your code.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2">

              <button
                onClick={handleReset}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#252936] hover:bg-[#343a49] text-gray-300 text-sm font-medium transition disabled:opacity-50"
              >
                <RotateCcw size={16} />
                Reset
              </button>

              <button
                onClick={handleAIFix}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-purple-950 hover:bg-purple-900 text-purple-300 text-sm font-medium transition disabled:opacity-50"
              >
                <Sparkles size={16} />
                AI Fix
              </button>

              <button
                onClick={handleRun}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition disabled:opacity-50"
              >
                <Play size={16} />
                {loading ? "Processing..." : "Run Code"}
              </button>

            </div>
          </div>

          <CodeEditor
            code={code}
            onChange={setCode}
          />

        </section>

        {/* Input and Output */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          <InputPanel
            input={input}
            onChange={setInput}
          />

          <OutputPanel
            result={result}
            loading={loading}
            error={error}
            explanation={aiExplanation}
          />

        </section>

      </main>
    </div>
  );
}

export default App;