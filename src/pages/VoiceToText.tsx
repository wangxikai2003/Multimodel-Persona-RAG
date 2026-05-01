import { FileText, Download, Bold, Italic, Underline, List, ListOrdered, Mic, Square, Save, RotateCcw, Clock, Settings2, PlaySquare, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Separator } from '../components/ui/separator';

export function VoiceToText() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex px-4 py-2 text-xs font-medium text-muted-foreground items-center justify-between border-b bg-background/50">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-red-500 tracking-wide uppercase font-semibold">Live Session Active</span>
        </div>
        <Button variant="default" size="sm" className="h-7 text-xs bg-black text-white hover:bg-black/80">
          <Save className="h-3 w-3 mr-1.5" /> Save Progress
        </Button>
      </div>
      
      <div className="flex-1 flex overflow-hidden">
        {/* Left Pane - Full Records */}
        <div className="w-64 border-r bg-background flex flex-col">
          <div className="h-12 flex items-center justify-between px-4 border-b border-border/50">
            <h3 className="font-semibold text-sm">Full Records</h3>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <Download className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </div>
          <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-3">
              <FileText className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground w-40 leading-relaxed">
              Records will be generated automatically after the session concludes.
            </p>
            <p className="text-[10px] text-muted-foreground/60 mt-4 max-w-[160px]">
              Processing real-time audio streams...
            </p>
          </div>
        </div>

        {/* Center Pane - Collaborative Editor */}
        <div className="flex-1 bg-white border-r flex flex-col">
          {/* Header toolbar */}
          <div className="h-12 border-b flex items-center px-4 justify-between bg-white text-muted-foreground border-border/50">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8"><Bold className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Italic className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 underline"><Underline className="h-4 w-4" /></Button>
              <Separator orientation="vertical" className="h-4 mx-1" />
              <Button variant="ghost" size="icon" className="h-8 w-8"><List className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><ListOrdered className="h-4 w-4" /></Button>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="font-medium uppercase tracking-wide">Timestamps</span>
                <div className="w-8 h-4 bg-primary rounded-full relative shadow-inner cursor-pointer">
                  <div className="w-3 h-3 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm"></div>
                </div>
              </div>
              <span className="text-muted-foreground">1,248 words</span>
            </div>
          </div>
          
          <div className="flex-1 p-8 overflow-y-auto w-full max-w-3xl mx-auto">
            <h1 className="text-2xl font-semibold mb-6 tracking-tight">Key Discussion Points</h1>
            
            <div className="space-y-5">
              <div className="flex gap-4 group">
                <span className="text-[10px] font-mono text-muted-foreground/60 w-12 pt-1 opacity-100 group-hover:text-primary transition-colors cursor-pointer">
                  [00:14:22]
                </span>
                <p className="flex-1 text-sm leading-relaxed text-foreground/90">
                  The new market strategy revolves around a curated approach to user engagement. We should prioritize negative space in our visual identity to stand out from competitors who favor dense, data-heavy dashboards.
                </p>
              </div>

              <div className="flex gap-4 group">
                <span className="text-[10px] font-mono text-muted-foreground/60 w-12 pt-1 opacity-100 group-hover:text-primary transition-colors cursor-pointer">
                  [00:16:48]
                </span>
                <p className="flex-1 text-sm leading-relaxed text-foreground/90">
                  Focus on monochromatic palettes. The Ivory Mono style is the future of professional SaaS. Minimal hard lines, mostly tonal layering.
                </p>
              </div>

              <div className="ml-16 pl-4 border-l-2 border-primary/20 py-1 text-sm text-muted-foreground italic max-w-xl">
                "It is about removing the boxed-in feeling of modern software and moving towards an editorial experience."
              </div>
              
              <div className="flex gap-4 group">
                <span className="text-[10px] font-mono text-muted-foreground/60 w-12 pt-1 opacity-100 group-hover:text-primary transition-colors cursor-pointer">
                  [00:22:15]
                </span>
                <p className="flex-1 text-sm leading-relaxed text-foreground/90">
                  Action items:
                </p>
              </div>
              
              <ul className="ml-16 list-disc list-inside text-sm space-y-2 text-foreground/90">
                <li>Review typography hierarchy (Inter font).</li>
                <li>Eliminate 1px borders across the platform.</li>
                <li>Implement glassmorphism for navigation.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Pane - AI Assistant */}
        <div className="w-80 bg-[#FAFAFA] flex flex-col flex-shrink-0">
          <div className="h-12 border-b flex items-center px-4 font-semibold text-sm gap-2">
            <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
            </div>
            AI Assistant
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="flex justify-end">
              <div className="bg-black text-white text-sm py-2.5 px-4 rounded-2xl rounded-tr-sm max-w-[85%] leading-relaxed shadow-sm">
                Please extract all tasks mentioned so far.
              </div>
            </div>
            <div className="text-[10px] text-right text-muted-foreground uppercase tracking-wide mr-1 mt-1">You</div>
            
            <div className="flex justify-start">
              <div className="bg-white border text-sm py-3 px-4 rounded-2xl rounded-tl-sm max-w-[90%] shadow-sm leading-relaxed">
                <p className="font-medium mb-2 text-xs uppercase tracking-wide text-muted-foreground">Extracted Tasks:</p>
                <ol className="list-decimal list-inside space-y-1 mt-1 text-[13px] text-foreground/90">
                  <li>Review typography hierarchy.</li>
                  <li>Eliminate 1px borders.</li>
                  <li>Implement glassmorphism.</li>
                </ol>
              </div>
            </div>
            <div className="text-[10px] text-left text-muted-foreground uppercase tracking-wide ml-1 mt-1">Memosync AI</div>
          </div>
          
          <div className="p-3 bg-white border-t">
            <div className="relative">
              <Input 
                placeholder="Ask follow-up questions..." 
                className="pr-10 bg-[#FAFAFA] border-border text-sm rounded-xl py-5"
              />
              <Button size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground hover:text-black rounded-lg">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-[9px] text-center text-muted-foreground/60 mt-2 uppercase tracking-wider">
              AI can make mistakes. Verify important info.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Subtitle and Recording Bar */}
      <div className="h-[120px] bg-white border-t flex flex-col shrink-0">
        {/* Transcript Area */}
        <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full px-6 pt-2 pb-1 relative">
           <div className="absolute top-0 right-6 flex items-center gap-2 text-[10px] font-medium text-muted-foreground my-2">
             <span className="uppercase tracking-wider">Bilingual: EN/ZH</span>
             <span className="uppercase tracking-wider font-mono">Synced 100%</span>
           </div>
           
           <div className="flex items-center gap-2 text-xs font-semibold text-black mb-1.5 uppercase tracking-wide">
             <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
             Live Transcript (Real-Time Subtitles)
           </div>
           
           <div className="flex-1 overflow-y-auto space-y-2 pr-4 scrollbar-hide">
              <div className="flex gap-4 text-[13px] group">
                <div className="w-12 font-mono text-[10px] text-muted-foreground/60 pt-0.5">00:48:12</div>
                <div className="flex-1">
                  <div className="flex justify-between items-start gap-4">
                     <p className="text-foreground leading-snug">The user experience is paramount in this new version.</p>
                     <p className="text-[10px] text-muted-foreground tracking-wide mt-0.5">SPEAKER A</p>
                  </div>
                  <p className="text-muted-foreground/80 mt-0.5 text-xs">在这个新版本中，用户体验是至关重要的。</p>
                </div>
              </div>
              
              <div className="flex gap-4 text-[13px] group">
                <div className="w-12 font-mono text-[10px] text-muted-foreground/60 pt-0.5">00:48:25</div>
                <div className="flex-1">
                  <div className="flex justify-between items-start gap-4">
                     <p className="text-foreground leading-snug">We need to ensure all assets are synchronized across devices.</p>
                     <p className="text-[10px] text-muted-foreground tracking-wide mt-0.5">SPEAKER B</p>
                  </div>
                  <p className="text-muted-foreground/80 mt-0.5 text-xs">我们需要确保所有资源在设备之间同步。</p>
                </div>
              </div>
           </div>
        </div>

        {/* Recording Controls */}
        <div className="h-14 border-t bg-[#FAFAFA] flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <div>
              <div className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-0.5">Recording Duration</div>
              <div className="text-lg font-mono font-medium tracking-tight">00:48:32</div>
            </div>
            {/* simple visualizer */}
            <div className="flex items-end gap-0.5 h-6 pl-4 opacity-70">
               {[4,8,5,10,12,7,4,8,14,12,6,4,9,16,11,8,4].map((h, i) => (
                 <div key={i} className="w-1 bg-black rounded-t-sm animate-pulse" style={{ height: `${h * 1.5}px`, animationDelay: `${i * 0.1}s` }} />
               ))}
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <Button variant="outline" size="icon" className="h-9 w-9 rounded-full bg-white"><Mic className="h-4 w-4" /></Button>
             <Button variant="default" className="bg-black text-white hover:bg-black/80 rounded-full pl-3 pr-4 h-9">
               <Square className="h-3 w-3 mr-2" fill="currentColor"/> Stop Recording
             </Button>
             <Button variant="outline" size="icon" className="h-9 w-9 rounded-full bg-white"><PlaySquare className="h-4 w-4" /></Button>
          </div>
          
          <div className="flex items-center gap-6">
             <div className="flex flex-col items-center cursor-pointer text-muted-foreground hover:text-black">
                <RotateCcw className="h-4 w-4 mb-1" />
                <span className="text-[9px] uppercase tracking-wider font-semibold">History</span>
             </div>
             <div className="flex flex-col items-center cursor-pointer text-muted-foreground hover:text-black relative">
                <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                <Clock className="h-4 w-4 mb-1" />
                <span className="text-[9px] uppercase tracking-wider font-semibold">Sync Status</span>
             </div>
             <div className="flex flex-col items-center cursor-pointer text-muted-foreground hover:text-black">
                <Settings2 className="h-4 w-4 mb-1" />
                <span className="text-[9px] uppercase tracking-wider font-semibold">Settings</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
