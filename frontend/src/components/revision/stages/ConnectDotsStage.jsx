/**
 * components/revision/stages/ConnectDotsStage.jsx
 * Stage 4 – Real-world practical workflow diagram for programming concepts.
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Network, 
  Briefcase, 
  Sparkles, 
  Info, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Play, 
  Pause, 
  Loader2, 
  Layers, 
  Zap, 
  ArrowRight,
  HelpCircle,
  Code2
} from 'lucide-react';
import Button from '../../ui/Button';
import { generateStageQuestion } from '../../../api/gemini';

// ── Fallback dataset generator for offline / fallback scenarios ─────────────
const getFallbackWorkflowData = (topicName) => {
  const tLower = (topicName || '').toLowerCase();

  // 1. JWT / Authentication
  if (tLower.includes('jwt') || tLower.includes('auth') || tLower.includes('token')) {
    return {
      concept: topicName,
      projects: [
        {
          id: 'proj_login',
          projectName: 'User Login & Stay Signed-In',
          projectDescription: 'Keeping users logged in safely as they navigate pages.',
          whyUsed: 'JWT carries the user login proof in a secure token so the user stays logged in without typing their password on every page.',
          highlightStepIndex: 1,
          steps: [
            {
              stepNumber: 1,
              title: '1. User Enters Password',
              description: 'The user types their username and password into the login form.',
              isConceptStep: false
            },
            {
              stepNumber: 2,
              title: '2. Server Creates JWT',
              description: 'The server verifies the password and issues a signed JWT token containing the user ID.',
              isConceptStep: true,
              conceptRole: 'Concept Active: JWT Created'
            },
            {
              stepNumber: 3,
              title: '3. Token Saved in Storage',
              description: 'The browser saves the JWT token in localStorage or cookie.',
              isConceptStep: false
            },
            {
              stepNumber: 4,
              title: '4. Automatic Authorization',
              description: 'When opening the app again, the browser sends the token in the request header.',
              isConceptStep: false
            },
            {
              stepNumber: 5,
              title: '5. Dashboard Opens',
              description: 'The backend verifies the token and instantly loads the user dashboard.',
              isConceptStep: false
            }
          ]
        },
        {
          id: 'proj_profile',
          projectName: 'Protected User Profile Page',
          projectDescription: 'Preventing unauthenticated users from viewing private user data.',
          whyUsed: 'JWT acts like a digital VIP pass to verify access before showing sensitive profile information.',
          highlightStepIndex: 1,
          steps: [
            {
              stepNumber: 1,
              title: '1. Click "My Profile"',
              description: 'User taps the profile icon on the web app navbar.',
              isConceptStep: false
            },
            {
              stepNumber: 2,
              title: '2. Attach JWT Header',
              description: 'The frontend attaches Authorization: Bearer <JWT> to the request.',
              isConceptStep: true,
              conceptRole: 'Concept Active: Token Attached'
            },
            {
              stepNumber: 3,
              title: '3. Server Validates Pass',
              description: 'The backend validates the token signature to confirm user identity.',
              isConceptStep: false
            },
            {
              stepNumber: 4,
              title: '4. Render Profile Info',
              description: 'The app loads the user avatar, name, and email on the screen.',
              isConceptStep: false
            }
          ]
        }
      ]
    };
  }

  // 2. React State / State Management
  if (tLower.includes('state') || tLower.includes('react') || tLower.includes('useState') || tLower.includes('redux')) {
    return {
      concept: topicName,
      projects: [
        {
          id: 'proj_cart',
          projectName: 'Shopping Cart Item Counter',
          projectDescription: 'Updating the shopping cart badge live as items are added.',
          whyUsed: 'React State remembers the current list of cart items so the screen updates instantly whenever an item is added.',
          highlightStepIndex: 2,
          steps: [
            {
              stepNumber: 1,
              title: '1. Click "Add to Cart"',
              description: 'User clicks the button to add a pair of shoes to their cart.',
              isConceptStep: false
            },
            {
              stepNumber: 2,
              title: '2. Trigger Event Handler',
              description: 'The button onClick function fires and prepares the new item details.',
              isConceptStep: false
            },
            {
              stepNumber: 3,
              title: '3. React State Update',
              description: 'State updates with the new item: `setCartItems([...cart, newItem])`.',
              isConceptStep: true,
              conceptRole: 'Concept Active: State Changed'
            },
            {
              stepNumber: 4,
              title: '4. Screen Auto Re-Renders',
              description: 'React automatically updates the cart icon badge count from 0 to 1.',
              isConceptStep: false
            }
          ]
        },
        {
          id: 'proj_todo',
          projectName: 'Todo List Checkbox Toggle',
          projectDescription: 'Marking tasks complete in an interactive todo app.',
          whyUsed: 'React State keeps track of which tasks are finished so checked items strike through immediately.',
          highlightStepIndex: 1,
          steps: [
            {
              stepNumber: 1,
              title: '1. Tap Task Checkbox',
              description: 'User clicks the checkbox next to "Buy Grocery Items".',
              isConceptStep: false
            },
            {
              stepNumber: 2,
              title: '2. Toggle Task State',
              description: 'Component updates task state property `completed: true`.',
              isConceptStep: true,
              conceptRole: 'Concept Active: State Updated'
            },
            {
              stepNumber: 3,
              title: '3. Redraw Completed UI',
              description: 'The task item text renders with a line-through style.',
              isConceptStep: false
            }
          ]
        }
      ]
    };
  }

  // 3. API / Async / Fetch / Promises
  if (tLower.includes('api') || tLower.includes('fetch') || tLower.includes('promise') || tLower.includes('async')) {
    return {
      concept: topicName,
      projects: [
        {
          id: 'proj_weather',
          projectName: 'Live Weather Forecast Card',
          projectDescription: 'Fetching real-time weather data for any city.',
          whyUsed: 'APIs allow web apps to request live data from outside servers without refreshing the entire browser page.',
          highlightStepIndex: 2,
          steps: [
            {
              stepNumber: 1,
              title: '1. Type City Name',
              description: 'User types "Tokyo" into the weather search box.',
              isConceptStep: false
            },
            {
              stepNumber: 2,
              title: '2. Show Loading Spinner',
              description: 'App displays a quick loading indicator while waiting for data.',
              isConceptStep: false
            },
            {
              stepNumber: 3,
              title: '3. Fetch API Request',
              description: 'App sends request `fetch("https://api.weather.com?city=Tokyo")`.',
              isConceptStep: true,
              conceptRole: 'Concept Active: API Fetch Sent'
            },
            {
              stepNumber: 4,
              title: '4. Receive JSON Response',
              description: 'Weather server returns JSON object with temperature and sunny status.',
              isConceptStep: false
            },
            {
              stepNumber: 5,
              title: '5. Render Weather Card',
              description: 'App displays temperature badge (24°C Sunny) on screen.',
              isConceptStep: false
            }
          ]
        },
        {
          id: 'proj_quote',
          projectName: 'Random Motivation Quote Generator',
          projectDescription: 'Displaying a new inspiring quote at the tap of a button.',
          whyUsed: 'APIs pull fresh inspirational quotes dynamically from an online database.',
          highlightStepIndex: 1,
          steps: [
            {
              stepNumber: 1,
              title: '1. Tap "New Quote"',
              description: 'User taps the refresh button to get a new quote.',
              isConceptStep: false
            },
            {
              stepNumber: 2,
              title: '2. Call Quotes API',
              description: 'App executes `fetch()` to retrieve a random quote object.',
              isConceptStep: true,
              conceptRole: 'Concept Active: API Call'
            },
            {
              stepNumber: 3,
              title: '3. Update Quote Text',
              description: 'The app replaces screen text with the newly fetched quote.',
              isConceptStep: false
            }
          ]
        }
      ]
    };
  }

  // 4. General / Default Fallback for any topic
  return {
    concept: topicName || 'Programming Concept',
    projects: [
      {
        id: 'proj_interactive_app',
        projectName: 'Interactive Web Feature',
        projectDescription: `Showing how ${topicName} powers user features in everyday web apps.`,
        whyUsed: `${topicName} handles data processing and logic so the web app responds accurately to user actions.`,
        highlightStepIndex: 1,
        steps: [
          {
            stepNumber: 1,
            title: '1. User Interaction',
            description: `User clicks a button or enters input in the web interface.`,
            isConceptStep: false
          },
          {
            stepNumber: 2,
            title: `2. Executing ${topicName}`,
            description: `${topicName} processes the input data and computes the necessary result.`,
            isConceptStep: true,
            conceptRole: `Concept Active: ${topicName}`
          },
          {
            stepNumber: 3,
            title: '3. Save & Update State',
            description: 'The computed result is saved in application memory.',
            isConceptStep: false
          },
          {
            stepNumber: 4,
            title: '4. Display Result',
            description: 'The UI updates on screen to show the completed result to the user.',
            isConceptStep: false
          }
        ]
      },
      {
        id: 'proj_simple_workflow',
        projectName: 'Simple User Dashboard Feature',
        projectDescription: `Managing user interactions smoothly using ${topicName}.`,
        whyUsed: `${topicName} keeps the application code clean, organized, and reliable for beginner projects.`,
        highlightStepIndex: 1,
        steps: [
          {
            stepNumber: 1,
            title: '1. Event Triggered',
            description: 'User triggers a feature on the dashboard screen.',
            isConceptStep: false
          },
          {
            stepNumber: 2,
            title: `2. ${topicName} Execution`,
            description: `Core ${topicName} code runs to update data and state.`,
            isConceptStep: true,
            conceptRole: `Concept Active: ${topicName}`
          },
          {
            stepNumber: 3,
            title: '3. Screen Feedback',
            description: 'A clear success message or updated view appears on screen.',
            isConceptStep: false
          }
        ]
      }
    ]
  };
};

const ConnectDotsStage = ({ onComplete, apiKey, topic }) => {
  const [loading, setLoading] = useState(true);
  const [workflowData, setWorkflowData] = useState(null);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const topicName = topic?.title || 'General Programming Concept';

  useEffect(() => {
    let isMounted = true;
    const fetchWorkflow = async () => {
      try {
        const data = await generateStageQuestion(apiKey, topic, 'connect_dots');
        if (isMounted) {
          if (data && data.projects && Array.isArray(data.projects) && data.projects.length > 0) {
            setWorkflowData(data);
          } else {
            // Fallback parsing if old schema structure returned
            setWorkflowData(getFallbackWorkflowData(topicName));
          }
        }
      } catch (err) {
        console.warn("Using local workflow fallback for Connect Dots:", err);
        if (isMounted) {
          setWorkflowData(getFallbackWorkflowData(topicName));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchWorkflow();
    return () => {
      isMounted = false;
    };
  }, [apiKey, topic, topicName]);

  // When project tab changes, reset active step index to 0 or highlightStepIndex
  useEffect(() => {
    if (workflowData && workflowData.projects && workflowData.projects[selectedProjectIndex]) {
      const activeProj = workflowData.projects[selectedProjectIndex];
      const conceptIdx = activeProj.highlightStepIndex ?? activeProj.steps.findIndex(s => s.isConceptStep);
      setActiveStepIndex(conceptIdx >= 0 ? conceptIdx : 0);
      setIsPlaying(false);
    }
  }, [selectedProjectIndex, workflowData]);

  // Auto-play timer for stepping through workflow
  useEffect(() => {
    let interval = null;
    if (isPlaying && workflowData && workflowData.projects[selectedProjectIndex]) {
      const totalSteps = workflowData.projects[selectedProjectIndex].steps.length;
      interval = setInterval(() => {
        setActiveStepIndex((prev) => (prev + 1) % totalSteps);
      }, 2500);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedProjectIndex, workflowData]);

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-indigo-400 gap-4 py-16">
        <Loader2 size={44} className="animate-spin text-primary-400" />
        <p className="animate-pulse text-base font-semibold text-dark-200">
          Mapping real-world visual workflow for <span className="text-primary-300 font-bold">{topicName}</span>...
        </p>
        <img 
          src="/ninja.gif" 
          alt="Loading animation" 
          className="w-44 h-44 object-contain drop-shadow-[0_0_15px_rgba(99,102,241,0.2)] mt-2"
        />
      </div>
    );
  }

  const currentProject = workflowData?.projects?.[selectedProjectIndex] || workflowData?.projects?.[0];
  const steps = currentProject?.steps || [];
  const activeStep = steps[activeStepIndex] || steps[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="max-w-4xl mx-auto w-full flex flex-col gap-6 py-2"
    >
      {/* Concept Header */}
      <div className="text-center shrink-0">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-300 text-xs font-bold uppercase tracking-wider mb-2">
          <Zap size={14} className="text-primary-400 animate-pulse" />
          Practical Real-World Usage
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center justify-center gap-2">
          <Code2 className="text-indigo-400" size={26} />
          {topicName} in Action
        </h2>
        <p className="text-dark-300 text-sm mt-1 max-w-xl mx-auto">
          Explore where and how <span className="text-indigo-300 font-semibold">{topicName}</span> operates inside production applications.
        </p>
      </div>

      {/* Project Switcher Bar */}
      {workflowData?.projects?.length > 1 && (
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <span className="text-xs text-dark-400 font-semibold mr-1 flex items-center gap-1">
            <Briefcase size={13} /> Project Examples:
          </span>
          {workflowData.projects.map((proj, idx) => {
            const isSelected = idx === selectedProjectIndex;
            return (
              <button
                key={proj.id || idx}
                onClick={() => setSelectedProjectIndex(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-primary-500/20 border-primary-500 text-white shadow-glow-sm scale-[1.02]'
                    : 'bg-dark-900/60 border-dark-700/60 text-dark-400 hover:text-dark-200 hover:border-dark-600'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-primary-400' : 'bg-dark-600'}`} />
                {proj.projectName}
              </button>
            );
          })}
        </div>
      )}

      {/* Active Project Header & One-Line "Why Used" Explanation Card */}
      <motion.div
        key={currentProject?.id || selectedProjectIndex}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="glass-card p-5 md:p-6 border border-dark-700/80 bg-dark-900/70 shadow-lg relative overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-dark-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Layers size={18} />
              </span>
              <h3 className="text-lg font-bold text-white">{currentProject?.projectName}</h3>
            </div>
            {currentProject?.projectDescription && (
              <p className="text-xs text-dark-400 mt-1">{currentProject.projectDescription}</p>
            )}
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                isPlaying 
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-300' 
                  : 'bg-dark-800 border-dark-700 text-dark-300 hover:text-white'
              }`}
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
              {isPlaying ? 'Pause Flow' : 'Play Flow'}
            </button>
          </div>
        </div>

        {/* Why Used Banner */}
        <div className="mt-4 p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-300 shrink-0 mt-0.5">
            <Sparkles size={16} />
          </div>
          <div>
            <span className="text-[11px] font-extrabold text-indigo-400 uppercase tracking-wider block">
              Why is {topicName} used here?
            </span>
            <p className="text-xs md:text-sm text-dark-100 font-medium leading-relaxed mt-0.5">
              {currentProject?.whyUsed}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Visual Workflow Steps Pathway */}
      <div className="glass-card p-5 md:p-6 bg-dark-900/80 border border-dark-700/80 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-dark-300 uppercase tracking-wider flex items-center gap-1.5">
            <Network size={15} className="text-indigo-400" />
            End-to-End Workflow ({steps.length} Steps)
          </span>
          <span className="text-xs text-dark-400">
            Click any step to view details
          </span>
        </div>

        {/* Workflow Timeline Horizontal Nodes */}
        <div className="relative py-4 overflow-x-auto scrollbar-none">
          {/* Connecting Line Background */}
          <div className="absolute top-1/2 left-6 right-6 h-1 -translate-y-1/2 bg-dark-800 z-0 rounded-full" />

          {/* Connected Line Active Progress Fill */}
          <motion.div 
            className="absolute top-1/2 left-6 h-1 -translate-y-1/2 bg-gradient-to-r from-indigo-500 via-primary-500 to-emerald-400 z-0 rounded-full"
            initial={false}
            animate={{ 
              width: steps.length > 1 ? `${(activeStepIndex / (steps.length - 1)) * 90}%` : '100%' 
            }}
            transition={{ duration: 0.4 }}
          />

          <div className="relative z-10 flex items-center justify-between min-w-[500px] px-2 gap-4">
            {steps.map((s, idx) => {
              const isActive = idx === activeStepIndex;
              const isConcept = s.isConceptStep;
              const isPassed = idx <= activeStepIndex;

              return (
                <div key={idx} className="flex flex-col items-center group cursor-pointer" onClick={() => setActiveStepIndex(idx)}>
                  {/* Step Node Circle */}
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-xs transition-all duration-300 border ${
                      isConcept
                        ? isActive
                          ? 'bg-primary-500 text-white border-primary-300 shadow-[0_0_20px_rgba(99,102,241,0.7)] scale-110'
                          : 'bg-primary-500/20 text-primary-300 border-primary-500/60 shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                        : isActive
                        ? 'bg-indigo-600 text-white border-indigo-400 shadow-glow-sm scale-110'
                        : isPassed
                        ? 'bg-dark-850 text-indigo-300 border-indigo-500/40'
                        : 'bg-dark-900 text-dark-500 border-dark-750'
                    }`}
                  >
                    {isConcept ? (
                      <Zap size={18} className={isActive ? 'animate-bounce text-yellow-300' : 'text-primary-400'} />
                    ) : (
                      <span>{s.stepNumber || idx + 1}</span>
                    )}

                    {/* Concept Highlight Outer Pulse Badge */}
                    {isConcept && (
                      <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-yellow-400 text-dark-950 font-black text-[9px] uppercase tracking-tighter shadow-md animate-pulse">
                        CONCEPT
                      </span>
                    )}
                  </motion.button>

                  {/* Node Short Label */}
                  <div className="mt-2 text-center max-w-[100px]">
                    <p className={`text-[11px] font-bold truncate transition-colors ${
                      isActive ? 'text-white' : isConcept ? 'text-primary-300' : 'text-dark-400'
                    }`}>
                      {s.title.replace(/^\d+\.\s*/, '')}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Tooltip & Detailed Popover Card */}
        <AnimatePresence mode="wait">
          {activeStep && (
            <motion.div
              key={activeStepIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className={`p-5 rounded-2xl border transition-all duration-300 relative ${
                activeStep.isConceptStep
                  ? 'bg-gradient-to-r from-primary-950/40 via-dark-900 to-indigo-950/40 border-primary-500/50 shadow-[0_0_20px_rgba(99,102,241,0.15)]'
                  : 'bg-dark-850/80 border-dark-700/80'
              }`}
            >
              {/* Step Tooltip Header */}
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    activeStep.isConceptStep
                      ? 'bg-primary-500/20 text-primary-300 border border-primary-500/40'
                      : 'bg-dark-700 text-dark-200'
                  }`}>
                    Step {activeStep.stepNumber || activeStepIndex + 1} of {steps.length}
                  </span>

                  {activeStep.isConceptStep && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-yellow-400/20 border border-yellow-400/40 text-yellow-300 text-xs font-extrabold">
                      <Zap size={13} className="text-yellow-400 fill-yellow-400" />
                      {activeStep.conceptRole || `${topicName} Active Here`}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex(prev => Math.max(0, prev - 1))}
                    className="p-1.5 rounded-lg bg-dark-800 hover:bg-dark-700 text-dark-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    disabled={activeStepIndex === steps.length - 1}
                    onClick={() => setActiveStepIndex(prev => Math.min(steps.length - 1, prev + 1))}
                    className="p-1.5 rounded-lg bg-dark-800 hover:bg-dark-700 text-dark-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              {/* Step Title & Tooltip Description */}
              <h4 className="text-base font-bold text-white mt-1 flex items-center gap-2">
                {activeStep.title}
              </h4>
              <p className="text-xs md:text-sm text-dark-200 mt-2 leading-relaxed font-medium">
                {activeStep.description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer / Continue to next stage action */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <p className="text-xs text-dark-400 text-center sm:text-left flex items-center gap-1.5">
          <CheckCircle2 size={15} className="text-green-400" />
          Real-world usage clear? Complete this stage to move forward in your revision journey.
        </p>

        <Button
          variant="primary"
          size="lg"
          onClick={onComplete}
          className="w-full sm:w-auto shadow-glow-sm"
        >
          Continue Journey
          <ArrowRight size={16} className="ml-1" />
        </Button>
      </div>
    </motion.div>
  );
};

export default ConnectDotsStage;
