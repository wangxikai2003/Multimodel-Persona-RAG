import { useState } from 'react';
import { Search, Settings, HelpCircle, AudioLines, FileSpreadsheet, Network } from 'lucide-react';
import { cn } from './lib/utils';
import { VoiceToText } from './pages/VoiceToText';
import { StructuredData } from './pages/StructuredData';
import { KnowledgeNetwork } from './pages/KnowledgeNetwork';
import { Input } from './components/ui/input';
import { Avatar, AvatarFallback } from './components/ui/avatar';
import { Button } from './components/ui/button';

export default function App() {
  const [activeTab, setActiveTab] = useState('voice');

  return (
    <div className="flex flex-col h-screen w-full bg-background border-border">
      {/* Top Header Navigation */}
      <header className="flex h-14 items-center justify-between px-6 border-b border-border bg-card">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg tracking-tight">Memosync</span>
          </div>

          <nav className="flex items-center space-x-1 lg:space-x-2">
            <TabButton 
              active={activeTab === 'voice'} 
              onClick={() => setActiveTab('voice')}
              label="Voice to Text" 
            />
            <TabButton 
              active={activeTab === 'structured'} 
              onClick={() => setActiveTab('structured')}
              label="Structured Data" 
            />
            <TabButton 
              active={activeTab === 'network'} 
              onClick={() => setActiveTab('network')}
              label="Knowledge Network" 
            />
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              type="search" 
              placeholder="Search Memosync..." 
              className="w-64 pl-9 h-8 bg-muted/50 border-transparent focus-visible:bg-background focus-visible:border-ring transition-colors"
            />
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <HelpCircle className="h-4 w-4" />
          </Button>
          <Avatar className="h-8 w-8 cursor-pointer">
            <AvatarFallback className="bg-primary/10 text-primary font-medium text-xs">U</AvatarFallback>
          </Avatar>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative bg-[#F9FAFB]">
        {activeTab === 'voice' && <VoiceToText />}
        {activeTab === 'structured' && <StructuredData />}
        {activeTab === 'network' && <KnowledgeNetwork />}
      </main>
    </div>
  );
}

function TabButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ease-in-out relative",
        active 
          ? "text-primary cursor-default" 
          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
      )}
    >
      {label}
      {active && (
        <span className="absolute bottom-[-16px] left-0 right-0 h-[2px] bg-primary rounded-t-full" />
      )}
    </button>
  );
}
