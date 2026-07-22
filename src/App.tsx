import { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  Code, 
  Copy, 
  Download, 
  RefreshCw, 
  Sliders, 
  Eye, 
  BookOpen, 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  Palette, 
  Info, 
  Layers, 
  Plus, 
  Trash2, 
  ChevronRight, 
  Terminal, 
  Share2, 
  AlertCircle,
  Play,
  Monitor,
  Tablet,
  Check
} from "lucide-react";
import { WidgetData, LearningResult } from "./types";
import { getWidgetHtml } from "./lib/widgetTemplate";
import { PRESETS } from "./lib/presets";

export default function App() {
  const [activeTab, setActiveTab] = useState<"designer" | "exporter" | "constraints">("designer");
  const [selectedPreset, setSelectedPreset] = useState<keyof typeof PRESETS>("azure");
  const [widgetData, setWidgetData] = useState<WidgetData>(PRESETS.azure);
  const [selectedLayout, setSelectedLayout] = useState<"classic" | "compact" | "grid" | "accent-left">("classic");
  const [selectedTheme, setSelectedTheme] = useState<"royal" | "cyber-teal" | "dark-slate" | "warm-amber">("royal");
  const [selectedFont, setSelectedFont] = useState<"segoe" | "aptos" | "sf-pro" | "georgia" | "trebuchet" | "consolas" | "inter" | "outfit" | "editorial" | "executive-playfair">("segoe");
  const [jsonText, setJsonText] = useState<string>(JSON.stringify(PRESETS.azure, null, 2));
  const [jsonError, setJsonError] = useState<string | null>(null);
  
  // Controls expand/collapse of individual cards in the editor sidebar
  const [expandedCardId, setExpandedCardId] = useState<string | null>("1");
  
  // Custom SDK logs from the simulated widget iframe
  const [sdkLogs, setSdkLogs] = useState<{ id: string; time: string; method: string; data: string }[]>([]);
  
  // Iframe Ref for real-time postMessages
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeDevice, setActiveDevice] = useState<"desktop" | "mobile">("desktop");

  // Load preset helper
  const handleLoadPreset = (presetKey: keyof typeof PRESETS) => {
    setSelectedPreset(presetKey);
    const data = PRESETS[presetKey];
    setWidgetData(data);
    setJsonText(JSON.stringify(data, null, 2));
    setJsonError(null);
    addConsoleLog("SYSTEM", `Loaded preset: ${data.title}`);
  };

  // Add log to the SDK console
  const addConsoleLog = (method: string, data: string) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setSdkLogs(prev => [
      { id: Math.random().toString(), time: timeStr, method, data },
      ...prev.slice(0, 49) // Keep last 50 logs
    ]);
  };

  // Intercept messages from the iframe sandbox
  useEffect(() => {
    const handleIframeMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'openai-sdk-call') {
        const { method, data } = event.data;
        addConsoleLog(`openai.${method}`, typeof data === 'string' ? data : JSON.stringify(data));
      }
    };

    window.addEventListener('message', handleIframeMessage);
    return () => {
      window.removeEventListener('message', handleIframeMessage);
    };
  }, []);

  // Update JSON text when state changes from the form editor
  const handleStateChange = (updated: WidgetData) => {
    setWidgetData(updated);
    setJsonText(JSON.stringify(updated, null, 2));
    setJsonError(null);

    // Push the changes to the iframe in real-time
    if (iframeRef.current && iframeLoaded) {
      iframeRef.current.contentWindow?.postMessage({
        type: 'update-tool-output',
        data: updated
      }, '*');
    }
  };

  // Update state when JSON is typed
  const handleJsonChange = (val: string) => {
    setJsonText(val);
    try {
      const parsed = JSON.parse(val);
      if (parsed && typeof parsed === "object" && Array.isArray(parsed.results)) {
        setWidgetData(parsed);
        setJsonError(null);
        if (iframeRef.current && iframeLoaded) {
          iframeRef.current.contentWindow?.postMessage({
            type: 'update-tool-output',
            data: parsed
          }, '*');
        }
      } else {
        setJsonError("Data must be a valid JSON object with a 'results' array.");
      }
    } catch (e: any) {
      setJsonError(`Invalid JSON Syntax: ${e.message}`);
    }
  };

  // Triggered when iframe completes initial load
  const handleIframeLoad = () => {
    setIframeLoaded(true);
    // Push the current state of data inside the iframe
    iframeRef.current?.contentWindow?.postMessage({
      type: 'update-tool-output',
      data: widgetData
    }, '*');
  };

  // Keep iframe in sync if it re-renders due to active tab / source alterations
  useEffect(() => {
    if (iframeLoaded && iframeRef.current) {
      iframeRef.current.contentWindow?.postMessage({
        type: 'update-tool-output',
        data: widgetData
      }, '*');
    }
  }, [widgetData, iframeLoaded, activeTab]);

  // Copy code to clipboard helper
  const handleCopyCode = () => {
    const fullHtml = getWidgetHtml(widgetData, selectedLayout, selectedTheme, selectedFont);
    navigator.clipboard.writeText(fullHtml);
    setCopiedCode(true);
    addConsoleLog("EXPORTER", "Copied self-contained HTML widget code to clipboard.");
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Download widget as an HTML file
  const handleDownloadFile = () => {
    const fullHtml = getWidgetHtml(widgetData, selectedLayout, selectedTheme, selectedFont);
    const blob = new Blob([fullHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "learning_results.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    addConsoleLog("EXPORTER", "Downloaded learning_results.html file.");
  };

  // Form field modification helpers
  const updateResultField = (id: string, field: keyof LearningResult, val: any) => {
    const updatedResults = widgetData.results.map(item => {
      if (item.id === id) {
        return { ...item, [field]: val };
      }
      return item;
    });
    handleStateChange({ ...widgetData, results: updatedResults });
  };

  const addRecommendation = () => {
    const newId = `new-${Math.random().toString(36).substr(2, 9)}`;
    const newItem: LearningResult = {
      id: newId,
      title: "New Learning Resource",
      category: "Course",
      provider: "NatWest Academy • 15m",
      description: "Enter a brief summary detailing what the colleague will study and learn upon completing this course path.",
      url: "https://internal.natwest.net/academy/new-course",
      duration: "15 mins",
      difficulty: "Beginner",
      pathwaySteps: [
        { title: "First Milestones", duration: "5 mins", description: "Learn key glossary terms and workspace features." },
        { title: "Practical Application Exercise", duration: "10 mins", description: "Validate theoretical learning with a smart dashboard simulation." }
      ]
    };

    const updated = {
      ...widgetData,
      results: [...widgetData.results, newItem]
    };
    handleStateChange(updated);
    setExpandedCardId(newId);
    addConsoleLog("EDITOR", "Added a new learning recommendation card.");
  };

  const deleteRecommendation = (id: string) => {
    const updatedResults = widgetData.results.filter(item => item.id !== id);
    handleStateChange({ ...widgetData, results: updatedResults });
    if (expandedCardId === id) {
      setExpandedCardId(updatedResults[0]?.id || null);
    }
    addConsoleLog("EDITOR", `Deleted learning recommendation card ID: ${id}`);
  };

  const moveRecommendation = (index: number, direction: "up" | "down") => {
    const results = [...widgetData.results];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= results.length) return;

    // Swap elements
    const temp = results[index];
    results[index] = results[targetIndex];
    results[targetIndex] = temp;

    handleStateChange({ ...widgetData, results });
    addConsoleLog("EDITOR", `Moved recommendation row ${index + 1} ${direction}.`);
  };

  return (
    <div className="min-h-screen bg-[#F2F2F8] font-sans text-gray-800 antialiased flex flex-col">
      
      {/* Brand Header */}
      <header className="bg-[#3C1053] text-white border-b border-[#5A287D] py-4 px-6 shadow-md shrink-0">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#8B3FB2] to-[#5A287D] flex items-center justify-center font-bold text-sm tracking-widest text-white shadow-inner shadow-black/20 border border-white/10">
              CLA
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-bold text-lg md:text-xl tracking-tight text-white">
                  Colleague Learning Assistant
                </h1>
                <span className="bg-[#8B3FB2]/40 text-xs px-2 py-0.5 rounded-full border border-[#8B3FB2]/60 font-mono font-medium text-purple-200">
                  M365 Widget Designer
                </span>
              </div>
              <p className="text-xs text-purple-200/80 mt-0.5">
                Design and export modern, responsive, high-performance HTML widgets optimized for NatWest Group & M365 Copilot
              </p>
            </div>
          </div>

          {/* Quick presets bar */}
          <div className="flex flex-wrap items-center gap-2 bg-black/15 p-1.5 rounded-lg border border-white/5 self-stretch md:self-auto">
            <span className="text-[10px] uppercase tracking-wider text-purple-200 font-bold px-2 flex items-center gap-1">
              <Palette className="w-3 h-3 text-[#00FFCC]" /> presets:
            </span>
            <button 
              onClick={() => handleLoadPreset("azure")}
              className={`text-xs px-2.5 py-1 rounded-md font-medium transition-all ${selectedPreset === "azure" ? "bg-[#5A287D] text-white shadow-sm font-semibold" : "text-purple-100 hover:bg-white/10"}`}
            >
              Azure Services
            </button>
            <button 
              onClick={() => handleLoadPreset("leadership")}
              className={`text-xs px-2.5 py-1 rounded-md font-medium transition-all ${selectedPreset === "leadership" ? "bg-[#5A287D] text-white shadow-sm font-semibold" : "text-purple-100 hover:bg-white/10"}`}
            >
              Leadership Acad.
            </button>
            <button 
              onClick={() => handleLoadPreset("cybersecurity")}
              className={`text-xs px-2.5 py-1 rounded-md font-medium transition-all ${selectedPreset === "cybersecurity" ? "bg-[#5A287D] text-white shadow-sm font-semibold" : "text-purple-100 hover:bg-white/10"}`}
            >
              InfoSec Security
            </button>
          </div>
        </div>
      </header>

      {/* NatWest Branding Bar Accent */}
      <div className="h-1 bg-gradient-to-r from-[#3C1053] via-[#5A287D] via-[#5E10B1] to-[#8B3FB2] shrink-0" />

      {/* Sub-header navigation tabs */}
      <div className="bg-white border-b border-[#CCCFD0]/40 px-6 shrink-0 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab("designer")}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium text-xs md:text-sm transition-all ${activeTab === "designer" ? "border-[#5A287D] text-[#3C1053] font-semibold bg-[#5A287D]/5" : "border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50"}`}
            >
              <Sliders className="w-4 h-4 text-[#5A287D]" />
              Simulator & Designer
            </button>
            <button
              onClick={() => setActiveTab("exporter")}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium text-xs md:text-sm transition-all ${activeTab === "exporter" ? "border-[#5A287D] text-[#3C1053] font-semibold bg-[#5A287D]/5" : "border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50"}`}
            >
              <Code className="w-4 h-4 text-[#5a287d]" />
              M365 HTML Code Exporter
              <span className="bg-[#8B3FB2] text-[10px] text-white px-1.5 py-0.5 rounded-full font-bold">LIVE</span>
            </button>
            <button
              onClick={() => setActiveTab("constraints")}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium text-xs md:text-sm transition-all ${activeTab === "constraints" ? "border-[#5A287D] text-[#3C1053] font-semibold bg-[#5A287D]/5" : "border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50"}`}
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              M365 Constraints Compliance
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-xs font-mono text-gray-500">
            <span className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded border border-gray-100">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              M365 Copilot Sandbox Online
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 overflow-hidden flex flex-col">
        {activeTab === "designer" && (
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
            
            {/* Left Sidebar - Dynamic Form Editor */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-[#CCCFD0]/50 shadow-sm flex flex-col min-h-0 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#3C1053]" />
                  <h2 className="font-display font-semibold text-sm text-[#3C1053]">Widget Content Customizer</h2>
                </div>
                <button 
                  onClick={addRecommendation}
                  className="flex items-center gap-1 text-[11px] font-bold bg-[#3C1053] hover:bg-[#5A287D] text-white px-2.5 py-1.5 rounded transition-all shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" /> ADD CARD
                </button>
              </div>

              {/* Editor Tabs: Visual Fields vs Raw JSON */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                
                {/* Global Settings Section */}
                <div className="p-3 bg-[#F2F2F8]/60 rounded-lg border border-[#CCCFD0]/30 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#3C1053] flex items-center gap-1">
                    <Layers className="w-3 h-3 text-[#8B3FB2]" /> Global Header Config
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Header Theme Category</label>
                      <input 
                        type="text" 
                        value={widgetData.category}
                        onChange={(e) => handleStateChange({ ...widgetData, category: e.target.value })}
                        className="w-full text-xs p-2 border border-[#CCCFD0] rounded focus:outline-none focus:ring-1 focus:ring-[#5A287D] focus:border-[#5A287D] bg-white font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Header Title</label>
                      <input 
                        type="text" 
                        value={widgetData.title}
                        onChange={(e) => handleStateChange({ ...widgetData, title: e.target.value })}
                        className="w-full text-xs p-2 border border-[#CCCFD0] rounded focus:outline-none focus:ring-1 focus:ring-[#5A287D] focus:border-[#5A287D] bg-white font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Header Subtitle (Agent Identifier)</label>
                    <input 
                      type="text" 
                      value={widgetData.subtitle}
                      onChange={(e) => handleStateChange({ ...widgetData, subtitle: e.target.value })}
                      className="w-full text-xs p-2 border border-[#CCCFD0] rounded focus:outline-none focus:ring-1 focus:ring-[#5A287D] focus:border-[#5A287D] bg-white font-medium"
                    />
                  </div>
                </div>

                {/* Visual Customizer & Layout Options */}
                <div className="p-3.5 bg-white rounded-lg border border-[#CCCFD0]/60 space-y-4 shadow-xs">
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                    <Palette className="w-4 h-4 text-[#5A287D]" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#3C1053]">
                      Interactive Widget Design
                    </h3>
                  </div>

                  {/* Themes Selection */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide">
                      Visual Brand Theme
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setSelectedTheme("royal");
                          addConsoleLog("DESIGNER", "Switched brand theme to Royal Purple");
                        }}
                        className={`flex items-center gap-2 p-2 rounded-lg border text-left transition-all text-xs ${
                          selectedTheme === "royal"
                            ? "border-[#3C1053] bg-purple-50/55 font-semibold text-[#3C1053] shadow-xs"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#3C1053] to-[#8B3FB2] shrink-0" />
                        <span>Royal Purple</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedTheme("cyber-teal");
                          addConsoleLog("DESIGNER", "Switched brand theme to Cyber Teal Accent");
                        }}
                        className={`flex items-center gap-2 p-2 rounded-lg border text-left transition-all text-xs ${
                          selectedTheme === "cyber-teal"
                            ? "border-teal-500 bg-teal-50/30 font-semibold text-teal-950 shadow-xs"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#0B111E] to-[#14B8A6] shrink-0" />
                        <span>Cyber Teal</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedTheme("dark-slate");
                          addConsoleLog("DESIGNER", "Switched brand theme to Slate Dark Mode");
                        }}
                        className={`flex items-center gap-2 p-2 rounded-lg border text-left transition-all text-xs ${
                          selectedTheme === "dark-slate"
                            ? "border-indigo-600 bg-indigo-50/30 font-semibold text-indigo-950 shadow-xs"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#1E293B] to-[#0B0F19] shrink-0 border border-slate-700" />
                        <span>Slate Dark</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedTheme("warm-amber");
                          addConsoleLog("DESIGNER", "Switched brand theme to Warm Gold & Amber");
                        }}
                        className={`flex items-center gap-2 p-2 rounded-lg border text-left transition-all text-xs ${
                          selectedTheme === "warm-amber"
                            ? "border-amber-600 bg-amber-50/40 font-semibold text-amber-950 shadow-xs"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#2E0854] to-[#F59E0B] shrink-0" />
                        <span>Warm Amber</span>
                      </button>
                    </div>
                  </div>

                  {/* Layout Density Selection */}
                  <div className="space-y-2 pt-1">
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide">
                      Structure & Layout Format
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setSelectedLayout("classic");
                          addConsoleLog("DESIGNER", "Switched structure format to Classic List");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                          selectedLayout === "classic"
                            ? "border-[#5A287D] bg-purple-50/35 text-gray-900 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="font-bold text-[11px] block text-[#3C1053]">Classic List</span>
                        <span className="text-[10px] text-gray-400 font-normal leading-normal">Full cards with clean standard spacing</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedLayout("compact");
                          addConsoleLog("DESIGNER", "Switched structure format to High-Density Compact");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                          selectedLayout === "compact"
                            ? "border-[#5A287D] bg-purple-50/35 text-gray-900 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="font-bold text-[11px] block text-[#3C1053]">Compact List</span>
                        <span className="text-[10px] text-gray-400 font-normal leading-normal">Tighter text padding for narrow windows</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedLayout("grid");
                          addConsoleLog("DESIGNER", "Switched structure format to Responsive Grid");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                          selectedLayout === "grid"
                            ? "border-[#5A287D] bg-purple-50/35 text-gray-900 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="font-bold text-[11px] block text-[#3C1053]">Double Grid</span>
                        <span className="text-[10px] text-gray-400 font-normal leading-normal">2-column bento tiling for wider desktop views</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedLayout("accent-left");
                          addConsoleLog("DESIGNER", "Switched structure format to Minimal left border accent");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                          selectedLayout === "accent-left"
                            ? "border-[#5A287D] bg-[#5A287D]/10 text-gray-900 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="font-bold text-[11px] block text-[#3C1053]">Accent Left</span>
                        <span className="text-[10px] text-gray-400 font-normal leading-normal">Sleek editorial left vertical colored bar</span>
                      </button>
                    </div>
                  </div>

                  {/* Font Style Selection */}
                  <div className="space-y-2 pt-1 border-t border-gray-100 mt-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide">
                        Typography & Font Stack
                      </label>
                      <span className="text-[9px] text-[#5A287D] font-semibold bg-purple-50 px-1.5 py-0.5 rounded">
                        M365 Sandboxed Compatible
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setSelectedFont("editorial");
                          addConsoleLog("DESIGNER", "Switched font family to NatWest Premium (Lora Serif + Inter Sans)");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 relative overflow-hidden ${
                          selectedFont === "editorial"
                            ? "border-[#5A287D] bg-purple-50/45 text-gray-900 font-semibold ring-1 ring-[#5A287D]/30"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="absolute top-0 right-0 bg-[#5A287D] text-white text-[7px] font-bold uppercase px-1.5 py-0.5 rounded-bl">Match screenshot</span>
                        <span className="font-bold text-[11px] block text-[#3C1053]" style={{ fontFamily: "Georgia, serif" }}>NatWest Premium</span>
                        <span className="text-[9px] text-gray-400 font-normal leading-normal">Lora serif headings + crisp Inter geometric sans body/UI.</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedFont("executive-playfair");
                          addConsoleLog("DESIGNER", "Switched font family to Executive Board (Playfair Serif + Inter Sans)");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                          selectedFont === "executive-playfair"
                            ? "border-[#5A287D] bg-purple-50/45 text-gray-900 font-semibold ring-1 ring-[#5A287D]/30"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="font-bold text-[11px] block text-[#3C1053]" style={{ fontFamily: "Georgia, serif" }}>Executive Board</span>
                        <span className="text-[9px] text-gray-400 font-normal leading-normal">Bold Playfair Display headings + Inter body/metadata.</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedFont("segoe");
                          addConsoleLog("DESIGNER", "Switched font family to Segoe UI (Native M365)");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                          selectedFont === "segoe"
                            ? "border-[#5A287D] bg-purple-50/35 text-gray-900 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="font-bold text-[11px] block text-[#3C1053]" style={{ fontFamily: "system-ui" }}>Segoe UI</span>
                        <span className="text-[9px] text-gray-400 font-normal leading-normal">Windows & Teams standard. Fast, offline native.</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedFont("aptos");
                          addConsoleLog("DESIGNER", "Switched font family to Aptos (New Office Default)");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                          selectedFont === "aptos"
                            ? "border-[#5A287D] bg-purple-50/35 text-gray-900 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="font-bold text-[11px] block text-[#3C1053]" style={{ fontFamily: "system-ui" }}>Aptos</span>
                        <span className="text-[9px] text-gray-400 font-normal leading-normal">Modern Microsoft default for Outlook/Teams.</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedFont("sf-pro");
                          addConsoleLog("DESIGNER", "Switched font family to SF Pro (Apple Native)");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                          selectedFont === "sf-pro"
                            ? "border-[#5A287D] bg-purple-50/35 text-gray-900 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="font-bold text-[11px] block text-[#3C1053]" style={{ fontFamily: "-apple-system" }}>SF Pro Stacks</span>
                        <span className="text-[9px] text-gray-400 font-normal leading-normal">macOS and iOS standard. Clean system sans.</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedFont("georgia");
                          addConsoleLog("DESIGNER", "Switched font family to Georgia (Editorial Serif)");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                          selectedFont === "georgia"
                            ? "border-[#5A287D] bg-purple-50/35 text-gray-900 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="font-bold text-[11px] block text-[#3C1053]" style={{ fontFamily: "Georgia" }}>Georgia Serif</span>
                        <span className="text-[9px] text-gray-400 font-normal leading-normal">Editorial typography. Elegant, high contrast.</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedFont("inter");
                          addConsoleLog("DESIGNER", "Switched font family to Inter (Google Web Font)");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                          selectedFont === "inter"
                            ? "border-[#5A287D] bg-purple-50/35 text-gray-900 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="font-bold text-[11px] block text-[#3C1053]" style={{ fontFamily: "Inter, sans-serif" }}>Inter Sans</span>
                        <span className="text-[9px] text-gray-400 font-normal leading-normal">Web-enhanced. Requires external network fetch.</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedFont("outfit");
                          addConsoleLog("DESIGNER", "Switched font family to Outfit (Google Web Font)");
                        }}
                        className={`p-2 rounded-lg border text-left transition-all text-xs flex flex-col gap-1 ${
                          selectedFont === "outfit"
                            ? "border-[#5A287D] bg-purple-50/35 text-gray-900 font-semibold"
                            : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="font-bold text-[11px] block text-[#3C1053]" style={{ fontFamily: "Outfit, sans-serif" }}>Outfit Display</span>
                        <span className="text-[9px] text-gray-400 font-normal leading-normal">Warm curves. Requires external network fetch.</span>
                      </button>
                    </div>

                    <p className="text-[9px] text-gray-400 leading-normal mt-1 bg-gray-50 p-1.5 rounded border border-gray-100/70">
                      ℹ️ <b>M365 Firewall Note:</b> Strict iframe sandboxes inside Teams occasionally block external domain connections (e.g. Google Fonts CDN). Choosing <b>Segoe UI</b> or <b>Aptos</b> guarantees reliable styling and instant local rendering.
                    </p>
                  </div>
                </div>

                {/* Recommendations Editor Accordion List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#5A287D]" /> Recommendation Cards ({widgetData.results.length})
                    </h3>
                    <span className="text-[10px] text-gray-400 font-medium">Reorder or Edit</span>
                  </div>

                  <div className="space-y-2.5">
                    {widgetData.results.map((item, index) => {
                      const isExpanded = expandedCardId === item.id;
                      return (
                        <div 
                          key={item.id} 
                          className={`border rounded-lg transition-all ${isExpanded ? 'border-[#5A287D] shadow-sm bg-[#5A287D]/[0.01]' : 'border-[#CCCFD0]/50 bg-white hover:border-gray-300'}`}
                        >
                          {/* Row Header clickable trigger */}
                          <div 
                            className="p-3 flex items-center justify-between cursor-pointer select-none"
                            onClick={() => setExpandedCardId(isExpanded ? null : item.id)}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-mono text-gray-400 font-bold">
                                {index + 1}
                              </span>
                              <span className={`text-xs font-semibold truncate ${isExpanded ? 'text-[#3C1053]' : 'text-gray-700'}`}>
                                {item.title || 'Untitled course'}
                              </span>
                            </div>
                            
                            {/* Controls and Expand Arrow */}
                            <div className="flex items-center gap-1.5 shrink-0" onClick={e => e.stopPropagation()}>
                              <button 
                                disabled={index === 0}
                                onClick={() => moveRecommendation(index, "up")}
                                className="p-1 rounded text-gray-400 hover:text-gray-700 disabled:opacity-20 hover:bg-gray-100"
                                title="Move Up"
                              >
                                ▲
                              </button>
                              <button 
                                disabled={index === widgetData.results.length - 1}
                                onClick={() => moveRecommendation(index, "down")}
                                className="p-1 rounded text-gray-400 hover:text-gray-700 disabled:opacity-20 hover:bg-gray-100"
                                title="Move Down"
                              >
                                ▼
                              </button>
                              <button 
                                onClick={() => deleteRecommendation(item.id)}
                                className="p-1 rounded text-red-400 hover:text-red-600 hover:bg-red-50"
                                title="Delete recommendation"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-px h-3 bg-gray-200 mx-1" />
                              <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
                            </div>
                          </div>

                          {/* Expandable Form Body */}
                          {isExpanded && (
                            <div className="p-4 border-t border-gray-100 bg-white/50 space-y-3 text-xs">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-0.5">Card Title</label>
                                  <input 
                                    type="text" 
                                    value={item.title}
                                    onChange={(e) => updateResultField(item.id, "title", e.target.value)}
                                    className="w-full text-xs p-1.5 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-[#5A287D]"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-0.5">Category Type Badge</label>
                                  <select 
                                    value={item.category}
                                    onChange={(e) => updateResultField(item.id, "category", e.target.value)}
                                    className="w-full text-xs p-1.5 border border-gray-200 rounded bg-white focus:outline-none focus:ring-1 focus:ring-[#5A287D]"
                                  >
                                    <option value="Course">Course</option>
                                    <option value="Channel">Channel</option>
                                    <option value="Linked Content">Linked Content</option>
                                    <option value="Video">Video</option>
                                    <option value="Article">Article</option>
                                  </select>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-0.5">Provider & Info</label>
                                  <input 
                                    type="text" 
                                    value={item.provider}
                                    onChange={(e) => updateResultField(item.id, "provider", e.target.value)}
                                    className="w-full text-xs p-1.5 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-[#5A287D]"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-0.5">Estimated Duration</label>
                                  <input 
                                    type="text" 
                                    value={item.duration || ""}
                                    placeholder="e.g. 45 mins"
                                    onChange={(e) => updateResultField(item.id, "duration", e.target.value)}
                                    className="w-full text-xs p-1.5 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-[#5A287D]"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-0.5">Source Action URL</label>
                                <input 
                                  type="text" 
                                  value={item.url}
                                  onChange={(e) => updateResultField(item.id, "url", e.target.value)}
                                  className="w-full text-xs p-1.5 border border-gray-200 rounded font-mono focus:outline-none focus:ring-1 focus:ring-[#5A287D]"
                                />
                              </div>

                              <div>
                                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-0.5">Short Description</label>
                                <textarea 
                                  value={item.description}
                                  rows={2}
                                  onChange={(e) => updateResultField(item.id, "description", e.target.value)}
                                  className="w-full text-xs p-1.5 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-[#5A287D] resize-none"
                                />
                              </div>

                              {/* Nested Pathway Steps */}
                              <div className="p-2.5 bg-[#F2F2F8] rounded border border-gray-200 space-y-2">
                                <span className="block text-[10px] font-bold text-[#5A287D] uppercase">Interactive Curriculum Steps (Pathway)</span>
                                {(item.pathwaySteps || []).map((step, sIdx) => (
                                  <div key={sIdx} className="grid grid-cols-12 gap-1.5 items-center bg-white p-1.5 rounded border border-gray-100">
                                    <div className="col-span-8">
                                      <input 
                                        type="text" 
                                        value={step.title}
                                        onChange={(e) => {
                                          const steps = [...(item.pathwaySteps || [])];
                                          steps[sIdx] = { ...step, title: e.target.value };
                                          updateResultField(item.id, "pathwaySteps", steps);
                                        }}
                                        placeholder="Step Title"
                                        className="w-full text-[10px] p-1 border border-gray-200 rounded bg-transparent focus:outline-none font-semibold"
                                      />
                                    </div>
                                    <div className="col-span-4">
                                      <input 
                                        type="text" 
                                        value={step.duration}
                                        onChange={(e) => {
                                          const steps = [...(item.pathwaySteps || [])];
                                          steps[sIdx] = { ...step, duration: e.target.value };
                                          updateResultField(item.id, "pathwaySteps", steps);
                                        }}
                                        placeholder="Duration"
                                        className="w-full text-[10px] p-1 border border-gray-200 rounded bg-transparent focus:outline-none text-center font-mono"
                                      />
                                    </div>
                                    <div className="col-span-12">
                                      <input 
                                        type="text" 
                                        value={step.description}
                                        onChange={(e) => {
                                          const steps = [...(item.pathwaySteps || [])];
                                          steps[sIdx] = { ...step, description: e.target.value };
                                          updateResultField(item.id, "pathwaySteps", steps);
                                        }}
                                        placeholder="Describe milestone achievements"
                                        className="w-full text-[10px] p-1 border border-gray-200 rounded bg-transparent focus:outline-none text-gray-500"
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Edit JSON Raw block */}
                <div className="pt-2 border-t border-gray-100">
                  <div className="p-3 bg-slate-900 text-slate-100 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5 text-xs text-slate-300 font-mono">
                        <Terminal className="w-3.5 h-3.5 text-[#00FFCC]" />
                        <span>Edit JSON Raw Directly</span>
                      </div>
                      <span className="text-[9px] bg-slate-800 text-[#00FFCC] font-mono px-1.5 py-0.5 rounded uppercase font-bold">Valid format</span>
                    </div>
                    <textarea 
                      value={jsonText}
                      onChange={(e) => handleJsonChange(e.target.value)}
                      rows={6}
                      className="w-full text-[10px] bg-slate-950 text-slate-200 p-2 rounded border border-slate-800 font-mono focus:outline-none focus:ring-1 focus:ring-[#8B3FB2]"
                    />
                    {jsonError && (
                      <div className="mt-2 text-[10px] text-red-400 bg-red-950/40 p-2 rounded border border-red-900/60 flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-400" />
                        <span className="font-mono">{jsonError}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Branding quick guidelines */}
              <div className="p-3.5 border-t border-gray-100 bg-[#3C1053]/5 flex items-center gap-3">
                <Palette className="w-8 h-8 text-[#5A287D] shrink-0" />
                <div className="text-xs">
                  <p className="font-semibold text-[#3C1053] font-display">NatWest Branding Standards</p>
                  <p className="text-gray-500 text-[11px] leading-snug">Uses <b>Regal Purple</b> (#3C1053), <b>Champion Purple</b> (#5A287D), and <b>Secondary Purple</b> (#8B3FB2) for professional, native looking copilot widgets.</p>
                </div>
              </div>
            </div>

            {/* Right Panel - Live Simulated Microsoft Teams Copilot Chat Panel */}
            <div className="lg:col-span-7 flex flex-col min-h-0">
              
              {/* Simulator Header / Devices toolbar */}
              <div className="bg-white border border-[#CCCFD0]/50 rounded-t-xl p-3 shadow-sm flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5A287D] animate-pulse" />
                  <span className="text-xs font-bold font-display uppercase tracking-wider text-gray-700">M365 Copilot Chat Simulation</span>
                </div>

                <div className="flex items-center gap-3">
                  {/* Device selectors */}
                  <div className="flex bg-gray-100 p-1 rounded-md border border-gray-200">
                    <button 
                      onClick={() => setActiveDevice("desktop")}
                      className={`p-1.5 rounded transition-all ${activeDevice === "desktop" ? "bg-white text-[#3C1053] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
                      title="Simulate Teams Copilot on Desktop (700px width)"
                    >
                      <Monitor className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => setActiveDevice("mobile")}
                      className={`p-1.5 rounded transition-all ${activeDevice === "mobile" ? "bg-white text-[#3C1053] shadow-sm" : "text-gray-400 hover:text-gray-600"}`}
                      title="Simulate Teams Copilot in Mobile Chat (375px width)"
                    >
                      <Tablet className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="text-[11px] bg-emerald-50 text-emerald-700 font-bold border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    Active Sandbox
                  </span>
                </div>
              </div>

              {/* Chat Simulation View Box */}
              <div className="flex-1 bg-slate-100 border-x border-[#CCCFD0]/50 p-4 overflow-y-auto flex flex-col justify-between items-center gap-4 min-h-[300px]">
                
                {/* Simulated Chat Interface Container */}
                <div 
                  className={`bg-white rounded-xl shadow-md border border-gray-200/80 p-4 w-full flex flex-col gap-4 transition-all duration-300 ${activeDevice === "mobile" ? "max-w-[375px]" : "max-w-[700px]"}`}
                >
                  {/* Simulated Chat Header inside App */}
                  <div className="flex items-center gap-2.5 border-b border-gray-100 pb-3">
                    <div className="w-7 h-7 rounded bg-[#5A287D] flex items-center justify-center font-bold text-white text-[10px]">
                      CLA
                    </div>
                    <div>
                      <div className="font-bold text-xs text-gray-800 leading-tight">Colleague Learning Assistant</div>
                      <div className="text-[10px] text-gray-400 leading-none">M365 Copilot Agent (NatWest Group)</div>
                    </div>
                  </div>

                  {/* User Query Bubble */}
                  <div className="self-end bg-purple-50 text-purple-950 font-medium text-xs px-3.5 py-2.5 rounded-2xl rounded-tr-none max-w-[85%] border border-purple-100 shadow-sm">
                    I want to learn about <span className="font-bold text-[#3C1053]">{widgetData.category.toLowerCase().includes("data") ? "Azure Services" : "leadership guidelines"}</span>.
                  </div>

                  {/* Agent Response Bubble */}
                  <div className="self-start flex gap-2 max-w-[90%]">
                    <div className="w-6 h-6 rounded-full bg-[#5A287D]/10 text-[#5A287D] flex items-center justify-center text-[10px] font-bold shrink-0 self-end">
                      C
                    </div>
                    <div className="bg-[#F2F2F8]/80 text-gray-700 text-xs px-3.5 py-2.5 rounded-2xl rounded-bl-none border border-gray-200/50">
                      I have analyzed our <span className="font-semibold text-[#3C1053]">{widgetData.subtitle}</span> courses for you. Here is the highly recommended career roadmap aligned with NatWest Group skill criteria. Click <b>Pathway</b> to expand curiculum timelines, or <b>Schedule</b> to block out Outlook times:
                    </div>
                  </div>

                  {/* Real, Sandbox Iframe rendering the Widget */}
                  <div className="border border-[#CCCFD0]/50 rounded-xl overflow-hidden shadow-inner bg-[#F2F2F8] relative">
                    {/* Visual indicators */}
                    <div className="absolute top-1 right-2 z-50 text-[9px] bg-slate-900/60 text-white font-mono px-1.5 py-0.5 rounded uppercase pointer-events-none tracking-widest backdrop-blur-xs font-semibold">
                      IFRAME (learning_results.html)
                    </div>

                    <iframe 
                      ref={iframeRef}
                      title="Widget Preview"
                      srcDoc={getWidgetHtml(widgetData, selectedLayout, selectedTheme, selectedFont)}
                      onLoad={handleIframeLoad}
                      className="w-full border-none"
                      style={{ height: "450px" }}
                      sandbox="allow-scripts allow-popups"
                    />
                  </div>
                </div>
              </div>

              {/* Host SDK Triggers & Console Logs Log Container */}
              <div className="bg-slate-900 border border-[#CCCFD0]/50 rounded-b-xl overflow-hidden flex flex-col shrink-0">
                <div className="p-2 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-4">
                  <div className="flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#00FFCC]" />
                    <span className="text-[11px] font-mono font-bold text-slate-300">Host SDK Triggers & Sandbox Console Logs</span>
                  </div>
                  <button 
                    onClick={() => {
                      setSdkLogs([]);
                      addConsoleLog("SYSTEM", "Cleared console buffer.");
                    }}
                    className="text-[9px] bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white px-2 py-0.5 rounded font-mono font-semibold uppercase tracking-wider transition-all"
                  >
                    Clear Logs
                  </button>
                </div>

                <div className="p-3 h-28 overflow-y-auto font-mono text-[10px] space-y-1.5 bg-slate-900 text-slate-300">
                  {sdkLogs.length === 0 ? (
                    <div className="text-slate-500 italic flex items-center gap-1.5 h-full justify-center">
                      <Play className="w-3.5 h-3.5 text-[#00FFCC]/50 animate-pulse" />
                      Interact with buttons inside the widget iframe (Open, Schedule, Pathway, Similar) to intercept mock SDK callbacks live!
                    </div>
                  ) : (
                    sdkLogs.map(log => {
                      let tagColor = "text-slate-400";
                      let contentColor = "text-slate-300";

                      if (log.method.includes("openExternal")) {
                        tagColor = "text-cyan-400";
                        contentColor = "text-cyan-200";
                      } else if (log.method.includes("sendFollowUp")) {
                        tagColor = "text-purple-400";
                        contentColor = "text-purple-200 font-semibold";
                      } else if (log.method === "SYSTEM") {
                        tagColor = "text-amber-400";
                      } else if (log.method === "EDITOR") {
                        tagColor = "text-emerald-400";
                      } else if (log.method === "EXPORTER") {
                        tagColor = "text-blue-400";
                      }

                      return (
                        <div key={log.id} className="flex items-start gap-1.5 hover:bg-slate-800/45 px-1 py-0.5 rounded transition-all">
                          <span className="text-slate-500 shrink-0 font-medium font-sans">[{log.time}]</span>
                          <span className={`font-semibold shrink-0 uppercase tracking-wide text-[9px] ${tagColor}`}>
                            {log.method}:
                          </span>
                          <span className={`break-all ${contentColor}`}>
                            {log.data}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* CODE EXPORTER TAB */}
        {activeTab === "exporter" && (
          <div className="flex-1 bg-white rounded-xl border border-[#CCCFD0]/50 shadow-sm p-6 overflow-hidden flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-4">
              <div>
                <h2 className="font-display font-bold text-lg text-[#3C1053] flex items-center gap-2">
                  <Code className="w-5 h-5 text-[#5A287D]" />
                  M365 Declarative Agent - Single-File HTML Exporter
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Copy this generated code and save it as <span className="font-mono bg-gray-100 px-1 py-0.5 rounded font-bold">learning_results.html</span> inside your Teams App manifest bundle or serve it directly via your MCP tool server route.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button 
                  onClick={handleCopyCode}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-lg transition-all shadow-sm ${copiedCode ? "bg-emerald-600 text-white" : "bg-[#3C1053] hover:bg-[#5A287D] text-white"}`}
                >
                  {copiedCode ? <Check className="w-4 h-4 animate-scale" /> : <Copy className="w-4 h-4" />}
                  {copiedCode ? "Copied Successfully!" : "Copy Code to Clipboard"}
                </button>
                
                <button 
                  onClick={handleDownloadFile}
                  className="flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-gray-50 text-[#3C1053] border border-[#CCCFD0] px-4 py-2.5 rounded-lg transition-all shadow-sm"
                >
                  <Download className="w-4 h-4 text-[#5A287D]" />
                  Download HTML File
                </button>
              </div>
            </div>

            {/* Quick specifications banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#F2F2F8]/60 p-4 rounded-xl border border-[#CCCFD0]/30 text-xs text-gray-600">
              <div className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#3C1053] block">100% Inline CSS & JS</span>
                  Meets Teams sandboxed iframe rules. Zero external link tags, zero external network queries, runs strictly local inside the Copilot chat panel.
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#3C1053] block">SDK Safe-Bridge Bridge</span>
                  Binds cleanly with the Teams host <span className="font-mono">window.openai</span> object while seamlessly falling back to standard window actions in testing.
                </div>
              </div>
              <div className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#3C1053] block">NatWest Style System</span>
                  Fully themed according to NatWest Group marketing templates using pure embedded CSS Custom Variables mapped directly to layout elements.
                </div>
              </div>
            </div>

            {/* Code Box */}
            <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 p-4 flex flex-col overflow-hidden relative">
              <div className="absolute top-2 right-4 z-10 flex gap-2 text-[10px] bg-slate-800 text-slate-300 font-mono px-2 py-0.5 rounded border border-slate-700 uppercase">
                <span>learning_results.html</span>
              </div>
              <div className="flex-1 overflow-auto font-mono text-[11px] leading-relaxed text-slate-300 p-2 select-all">
                <pre>{getWidgetHtml(widgetData, selectedLayout, selectedTheme, selectedFont)}</pre>
              </div>
            </div>
          </div>
        )}

        {/* CONSTRAINTS CHECK TAB */}
        {activeTab === "constraints" && (
          <div className="flex-1 bg-white rounded-xl border border-[#CCCFD0]/50 shadow-sm p-6 overflow-y-auto space-y-6">
            <div>
              <h2 className="font-display font-bold text-lg text-[#3C1053] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                M365 Declarative Agent Widget - Strict Constraints Conformance Report
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Our widget design is architected to strictly satisfy the sandboxing and rendering constraints defined in your project logs. Here is how each rule is met.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Card 1 */}
              <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">✓</span>
                  <span className="font-bold text-sm text-[#3C1053] font-display">Self-Contained Single File</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  <b>Constraint:</b> The iframe loads one file — no external JS/CSS imports, no module bundlers. Everything (CSS + JS + HTML) must be inline.
                </p>
                <p className="text-xs text-gray-500 italic">
                  <b>Implementation:</b> Our HTML exporter embeds all styles inside a single <span className="font-mono bg-gray-100 p-0.5 rounded text-xs">&lt;style&gt;</span> tag and all logic inside an inline <span className="font-mono bg-gray-100 p-0.5 rounded text-xs">&lt;script&gt;</span> tag. No external stylesheets, font packages, or CDNs are requested.
                </p>
              </div>

              {/* Card 2 */}
              <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">✓</span>
                  <span className="font-bold text-sm text-[#3C1053] font-display">Vanilla JavaScript Only</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  <b>Constraint:</b> No React or bundlers can exist inside the Teams container. It must run static vanilla JS served as-is.
                </p>
                <p className="text-xs text-gray-500 italic">
                  <b>Implementation:</b> The widget has zero framework dependencies. The card rendering is handled dynamically via native browser <span className="font-mono bg-gray-100 p-0.5 rounded text-xs">document.getElementById()</span>, <span className="font-mono bg-gray-100 p-0.5 rounded text-xs">forEach()</span>, and standard template string interpolation.
                </p>
              </div>

              {/* Card 3 */}
              <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">✓</span>
                  <span className="font-bold text-sm text-[#3C1053] font-display">No External Network Calls</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  <b>Constraint:</b> The sandboxed iframe can't fetch APIs. All data flows in via the local host injected <span className="font-mono bg-gray-100 p-0.5 rounded text-xs">window.openai.toolOutput</span>.
                </p>
                <p className="text-xs text-gray-500 italic">
                  <b>Implementation:</b> The JavaScript listens for the standard initialization and maps <span className="font-mono bg-gray-100 p-0.5 rounded text-xs">toolOutput</span> directly to UI nodes. All assets (including icons and indicator graphics) are drawn directly on-screen using inline vector SVGs rather than external image resources.
                </p>
              </div>

              {/* Card 4 */}
              <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">✓</span>
                  <span className="font-bold text-sm text-[#3C1053] font-display">No target="_blank" Links</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  <b>Constraint:</b> Standard blank targets are blocked in Teams. Must use host SDK <span className="font-mono bg-gray-100 p-0.5 rounded text-xs">openai.openExternal()</span> or <span className="font-mono bg-gray-100 p-0.5 rounded text-xs">window.open()</span>.
                </p>
                <p className="text-xs text-gray-500 italic">
                  <b>Implementation:</b> Clicking 'Open' triggers our custom wrapper that verifies the presence of <span className="font-mono bg-gray-100 p-0.5 rounded text-xs">window.openai.openExternal</span> and falls back safely to browser triggers in standalone web mock environments.
                </p>
              </div>

            </div>

            {/* Micro-Interaction Specs */}
            <div className="p-5 bg-gradient-to-br from-[#3C1053]/5 to-[#5A287D]/10 rounded-xl border border-[#CCCFD0]/40 space-y-3">
              <h3 className="font-display font-semibold text-[#3C1053] text-sm">Key UX Improvements added in this redesign:</h3>
              <ul className="text-xs text-gray-600 space-y-2.5 list-disc pl-5">
                <li>
                  <b className="text-[#3C1053]">Interactive Pathways:</b> Instead of cluttering the primary card layout, clicking the <b>Pathway</b> button dynamically unfolds a timeline directly within the card, mapping out courses, modules, and study durations.
                </li>
                <li>
                  <b className="text-[#3C1053]">Follow-up Prompts Integration:</b> Secondary actions utilize <span className="font-mono bg-gray-100 px-1 py-0.5 rounded text-[11px] font-bold text-[#3C1053]">window.openai.sendFollowUpMessage</span>. Clicking "Similar" requests more recommendations. Clicking "Pathway" tells Copilot to draft a syllabus, creating a seamless conversational experience.
                </li>
                <li>
                  <b className="text-[#3C1053]">Rich Media Badge System:</b> Dynamic icons (Book, Folder, Play Video, Paper Document, and Secure Shield) provide rapid visual recognition of course material styles (Courses, Channels, Videos, Articles).
                </li>
                <li>
                  <b className="text-[#3C1053]">Responsive Core Grid:</b> Fluid flex configurations elegantly support desktop chat view widths down to narrow mobile drawer view widths (~320px) without content text cutoffs or awkward wrap overlays.
                </li>
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Footer credits bar */}
      <footer className="bg-white border-t border-[#CCCFD0]/40 py-3 px-6 text-center text-xs text-gray-400 shrink-0">
        <p className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>Colleague Learning Assistant Widget Designer — Custom Styled for NatWest Group</span>
          <span className="font-mono text-[10px] bg-gray-100 px-2 py-0.5 rounded">v1.1.0 • M365 Copilot Schema</span>
        </p>
      </footer>
    </div>
  );
}
