import { useState } from "react";
import { Bot, Sparkles, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-80 h-96 rounded-2xl glass-card border border-border/50 shadow-xl flex flex-col overflow-hidden z-50"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-muted/10 border-b border-border/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Krishna's AI</h3>
                  <p className="text-[10px] text-primary flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="button-close-chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4">
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-primary/20 shrink-0 flex items-center justify-center mt-1">
                  <Bot className="w-3 h-3 text-primary" />
                </div>
                <div className="bg-muted/10 rounded-2xl rounded-tl-none p-3 text-sm text-foreground">
                  Hi there! I'm Krishna's AI assistant. While this is just a UI demo, in a real app, I'd help answer questions about his skills, projects, and availability. Feel free to reach out to him directly!
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-border/50 bg-muted/5">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Ask me anything..." 
                  className="w-full bg-background border border-border rounded-full pl-4 pr-10 py-2 text-sm text-foreground focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
                  disabled
                  data-testid="input-chat"
                />
                <button 
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground disabled:opacity-50"
                  disabled
                  data-testid="button-send-chat"
                >
                  <Send className="w-3 h-3 ml-[-1px]" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-[0_0_20px_rgba(59,130,246,0.3)] flex items-center justify-center z-50 hover:bg-primary/90 transition-colors"
        data-testid="button-toggle-chat"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
      </motion.button>
    </>
  );
}
