import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { useState } from "react";
import { Terminal, Copy, Check } from "lucide-react";

export default function CodeShowcaseSection() {
  const [ref, isInView] = useInView();
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const codeSnippets = [
    {
      title: "React Component",
      language: "tsx",
      code: `const AnimatedButton = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="px-8 py-4 rounded-lg
        bg-gradient-to-r from-purple-500
        to-blue-500"
    >
      Click Me
    </motion.button>
  );
};`,
    },
    {
      title: "TypeScript Hook",
      language: "ts",
      code: `function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T) => void] {
  const [storedValue, setStoredValue] =
    useState<T>(() => {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    });

  const setValue = (value: T) => {
    setStoredValue(value);
    localStorage.setItem(key, JSON.stringify(value));
  };

  return [storedValue, setValue];
}`,
    },
    {
      title: "CSS Animation",
      language: "css",
      code: `@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.floating-element {
  animation: float 3s ease-in-out infinite;
  background: linear-gradient(
    135deg,
    #667eea 0%,
    #764ba2 100%
  );
}`,
    },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section ref={ref} className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Code Showcase
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mb-4" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Clean, efficient, and modern code snippets
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Tabs */}
          <div className="flex gap-2 mb-4 overflow-x-auto">
            {codeSnippets.map((snippet, index) => (
              <button
                key={snippet.title}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-3 rounded-t-xl border-t border-x transition-all whitespace-nowrap ${
                  activeTab === index
                    ? "bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-purple-500/40 text-foreground"
                    : "bg-muted/30 border-purple-500/10 text-muted-foreground hover:bg-muted/50"
                }`}
              >
                {snippet.title}
              </button>
            ))}
          </div>

          {/* Code editor mockup */}
          <div className="rounded-2xl bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-500/10 border border-purple-500/20 backdrop-blur-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-purple-500/20">
              <div className="flex items-center gap-3">
                <Terminal className="w-5 h-5 text-purple-400" />
                <span className="text-sm text-muted-foreground">
                  {codeSnippets[activeTab].language}
                </span>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-all text-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Code content */}
            <div className="p-6 overflow-x-auto">
              <pre className="text-sm leading-relaxed">
                <code className="text-foreground/80 font-mono">
                  {codeSnippets[activeTab].code}
                </code>
              </pre>
            </div>
          </div>

          {/* Decorative elements */}
          <motion.div
            className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl opacity-0 blur-xl -z-10"
            animate={{ opacity: isInView ? 0.15 : 0 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      </div>
    </section>
  );
}
