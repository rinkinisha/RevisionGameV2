import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, BookOpen, ChevronDown } from 'lucide-react';
import API from '../api/axios';
import Loader from '../components/ui/Loader';
import Button from '../components/ui/Button';
import AIChat from '../components/revision/AIChat';
import WakeUpStage from '../components/revision/stages/WakeUpStage';
import MemoryStage from '../components/revision/stages/MemoryStage';
import ConnectDotsStage from '../components/revision/stages/ConnectDotsStage';
import MissionStage from '../components/revision/stages/MissionStage';
import BossBattleStage from '../components/revision/stages/BossBattleStage';
import AIAvatar from '../components/revision/shared/AIAvatar';
import toast from 'react-hot-toast';

const STAGES = [
  'intro',
  'wakeup',
  'memory',
  'conversation',
  'connect_dots',
  'mission',
  'boss_battle'
];

const STAGE_LABELS = {
  wakeup: 'Warmup',
  memory: 'Memory',
  conversation: 'AI Coach',
  connect_dots: 'Connect Dots',
  mission: 'Mission',
  boss_battle: 'Boss Battle'
};

const AIRevision = () => {
  const navigate = useNavigate();
  const location = useLocation();
  // Restore topic from localStorage if available
  const [selectedTopic, setSelectedTopic] = useState(() => {
    const saved = localStorage.getItem('neuronest_revision_selected_topic');
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Journey State (Restore stage index from localStorage if available)
  const [stageIndex, setStageIndex] = useState(() => {
    const saved = localStorage.getItem('neuronest_revision_stage_index');
    return saved ? parseInt(saved, 10) : 0;
  });
  const currentStage = STAGES[stageIndex];

  useEffect(() => {
    const fetchRevisionTopics = async () => {
      let activeTopic = null;

      // Prioritize topic passed via route state
      if (location.state?.topic) {
        activeTopic = location.state.topic;
      }

      try {
        // Fetch general database topics
        let dbTopics = [];
        try {
          const { data: topicsData } = await API.get('/topics');
          dbTopics = topicsData.data || [];
        } catch (err) {
          console.warn("Failed to fetch topics from DB:", err);
        }

        if (!activeTopic && dbTopics.length > 0) {
          activeTopic = dbTopics[0];
        }
      } catch (err) {
        console.warn("Failed to load topics:", err);
      } finally {
        if (activeTopic) {
          setSelectedTopic(activeTopic);
        }
      }
    };
    fetchRevisionTopics();
  }, [location.state]);

  const startJourney = () => {
    setStageIndex(1);
    localStorage.setItem('neuronest_revision_stage_index', '1');
    localStorage.setItem('neuronest_revision_selected_topic', JSON.stringify(selectedTopic));
  };

  const handleNextStage = () => {
    if (stageIndex < STAGES.length - 1) {
      const nextIndex = stageIndex + 1;
      setStageIndex(nextIndex);
      localStorage.setItem('neuronest_revision_stage_index', nextIndex.toString());
    } else {
      handleFinish();
    }
  };

  const clearRevisionProgress = () => {
    localStorage.removeItem('neuronest_revision_stage_index');
    localStorage.removeItem('neuronest_revision_selected_topic');
  };

  const handleFinish = () => {
    clearRevisionProgress();
    navigate('/dashboard');
  };

  const handleQuit = () => {
    clearRevisionProgress();
    setStageIndex(0);
  };

  const [showVideo, setShowVideo] = useState(() => !sessionStorage.getItem('ai_intro_played_v2'));

  const handleVideoEnd = () => {
    sessionStorage.setItem('ai_intro_played_v2', 'true');
    setShowVideo(false);
  };

  if (showVideo) {
    return (
      <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
        <video
          src="/intro-video.mp4"
          autoPlay
          muted
          playsInline
          onEnded={handleVideoEnd}
          className="w-full h-full object-contain max-w-full max-h-screen"
        />
        <button
          onClick={handleVideoEnd}
          className="absolute top-6 right-6 text-white/50 hover:text-white bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm z-[110] transition-colors"
        >
          Skip
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto min-h-[calc(100vh-8rem)] flex flex-col gap-6 py-4 px-4 sm:px-6">

      {/* Top Bar & Progress Trackers */}
      <div className="flex flex-col gap-4 shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {stageIndex > 0 ? (
            <div className="flex items-center justify-between w-full">
              <button
                onClick={handleQuit}
                className="text-dark-500 hover:text-white transition-colors text-sm font-semibold border border-dark-700/50 hover:border-red-500/30 px-3 py-1.5 rounded-xl bg-dark-900/20"
              >
                × Quit Journey
              </button>
              <div className="text-right">
                <span className="text-xs text-dark-400 font-bold uppercase tracking-wider">
                  Active Topic:
                </span>
                <span className="text-xs text-primary-400 font-bold ml-1.5">
                  {selectedTopic ? selectedTopic.title : 'General Revision'}
                </span>
              </div>
            </div>
          ) : (
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <Bot className="text-primary-400" size={24} />
                AI Revision Journey
              </h1>
            </div>
          )}
        </div>

        {/* Stepper (Shows active, completed, and locked stages) */}
        {stageIndex > 0 && (
          <div className="w-full flex items-center gap-2 overflow-x-auto py-2 border-b border-dark-800 scrollbar-none">
            {STAGES.slice(1).map((stage, idx) => {
              const stepNum = idx + 1;
              const isCompleted = stepNum < stageIndex;
              const isActive = stepNum === stageIndex;

              return (
                <div key={stage} className="flex items-center gap-2 shrink-0">
                  <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? 'bg-primary-500/10 border-primary-500 text-primary-300 shadow-glow-sm'
                      : isCompleted
                      ? 'bg-green-500/10 border-green-500/40 text-green-400'
                      : 'bg-dark-900/40 border-dark-850 text-dark-600'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? 'bg-primary-400 animate-pulse' : isCompleted ? 'bg-green-400' : 'bg-dark-700'
                    }`} />
                    {STAGE_LABELS[stage]}
                  </div>
                  {stepNum < STAGES.length - 1 && (
                    <span className="text-dark-800 text-xs font-bold">➔</span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Content Area with Sliding Animations */}
      <div className="flex-1 relative flex flex-col justify-center">
        <AnimatePresence mode="wait">

          {/* Intro Screen */}
          {currentStage === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 flex flex-col items-center justify-center text-center p-6 relative"
            >
              {/* Character Background/Header */}
              <div className="w-full max-w-lg h-64 md:h-80 mb-4 relative z-0">
                <AIAvatar className="w-full h-full" />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8, type: "spring" }}
                  className="absolute top-4 right-10 bg-dark-800/80 backdrop-blur-md border border-primary-500/30 px-4 py-2 rounded-2xl rounded-bl-sm shadow-glow-sm hidden md:block"
                >
                  <p className="text-xs text-primary-200 font-medium">Hello there! Ready?</p>
                </motion.div>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">
                Ready to level up?
              </h2>
              <p className="text-dark-300 max-w-md mx-auto mb-6 leading-relaxed relative z-10 text-sm md:text-base">
                This isn't a boring quiz. We'll start with a quick warmup, move to deep recall, challenge an AI Mentor, connect the dots, write code on a mission, and face a Boss Battle.
              </p>

              {/* Topic Information */}
              <div className="w-full max-w-sm mx-auto mb-10 z-10 relative">
                {selectedTopic ? (
                  <div className="p-3.5 bg-primary-500/10 border border-primary-500/20 rounded-xl text-left mt-4">
                    <span className="text-[10px] font-bold text-primary-400 uppercase tracking-wider block mb-1">
                      Active Topic for AI Revision
                    </span>
                    <div className="font-bold text-white truncate text-sm">
                      {selectedTopic.title}
                    </div>
                    {selectedTopic.subject && (
                      <div className="text-xs text-dark-400 mt-0.5">({selectedTopic.subject})</div>
                    )}
                  </div>
                ) : (
                  <div className="p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl text-left mt-4">
                    <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider block mb-1">
                      No Topic Available
                    </span>
                    <div className="text-xs text-dark-400">
                      Please add at least one topic under "My Topics" first.
                    </div>
                  </div>
                )}
              </div>

              <Button
                size="xl"
                onClick={startJourney}
                disabled={!selectedTopic}
                className="w-full max-w-xs shadow-glow-sm relative z-10"
              >
                Start Journey
              </Button>
            </motion.div>
          )}

          {/* Wake Up Stage */}
          {currentStage === 'wakeup' && (
            <motion.div
              key="wakeup"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1 flex flex-col"
            >
              <WakeUpStage onComplete={handleNextStage} apiKey="" topic={selectedTopic} />
            </motion.div>
          )}

          {/* Memory Challenge Stage */}
          {currentStage === 'memory' && (
            <motion.div
              key="memory"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1 flex flex-col"
            >
              <MemoryStage onComplete={handleNextStage} apiKey="" topic={selectedTopic} />
            </motion.div>
          )}

          {/* AI Conversation Stage */}
          {currentStage === 'conversation' && (
            <motion.div
              key="conversation"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1 flex flex-col glass-card overflow-hidden min-h-[500px]"
            >
              <AIChat topic={selectedTopic} apiKey="" onComplete={handleNextStage} />
            </motion.div>
          )}

          {/* Connect the Dots Stage */}
          {currentStage === 'connect_dots' && (
            <motion.div
              key="connect_dots"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1 flex flex-col"
            >
              <ConnectDotsStage onComplete={handleNextStage} apiKey="" topic={selectedTopic} />
            </motion.div>
          )}

          {/* Coding Mission Stage */}
          {currentStage === 'mission' && (
            <motion.div
              key="mission"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1 flex flex-col"
            >
              <MissionStage onComplete={handleNextStage} topic={selectedTopic} />
            </motion.div>
          )}

          {/* Boss Battle Stage */}
          {currentStage === 'boss_battle' && (
            <motion.div
              key="boss_battle"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1 flex flex-col"
            >
              <BossBattleStage onComplete={handleNextStage} topic={selectedTopic} />
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};

export default AIRevision;
