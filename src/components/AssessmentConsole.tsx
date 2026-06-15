/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Terminal, Play, Save, ChevronLeft, Award, CheckCircle, AlertTriangle, Cpu, TerminalSquare, RefreshCw } from "lucide-react";
import { Course, CourseEnrollment, QuizQuestion } from "../types";
import { storage } from "../lib/storage";

interface AssessmentConsoleProps {
  course: Course;
  enrollment: CourseEnrollment;
  assessmentType: "quiz" | "midterm" | "finalExam" | "essay" | "coding";
  onClose: () => void;
}

export default function AssessmentConsole({ course, enrollment, assessmentType, onClose }: AssessmentConsoleProps) {
  // Common states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPassed, setIsPassed] = useState<boolean | null>(null);

  // States for timed multi-choice questionnaires
  const questions: QuizQuestion[] = 
    assessmentType === "quiz" ? course.assessments.quiz.questions :
    assessmentType === "midterm" ? course.assessments.midterm.questions :
    assessmentType === "finalExam" ? course.assessments.finalExam.questions : [];

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState(
    (assessmentType === "quiz" ? course.assessments.quiz.timeLimitMinutes :
     assessmentType === "midterm" ? course.assessments.midterm.timeLimitMinutes :
     course.assessments.finalExam.timeLimitMinutes) * 60
  );
  const [timeoutTriggered, setTimeoutTriggered] = useState(false);

  // State for Essays
  const [essayText, setEssayText] = useState(
    enrollment.essaySubmission || 
    `To the Academic Board,\n\nI present my critique on the logical limits of external reality models, focusing on Kantian Transcendental Idealism and David Hume's problem of induction...\n\n`
  );
  const [wordCount, setWordCount] = useState(0);

  // State for Coding Terminal
  const [codeSnippet, setCodeSnippet] = useState(
    enrollment.codingSubmission || 
    `// CS-501: Advanced Distributed Consensus Layer\n// Complete the proposer state logic to guarantee quorum commitments\n\nimport { Node, Proposal, AcceptorState } from "./consensus";\n\nexport class PaxosProposer {\n  private proposalIndex: number = 0;\n\n  public async executePhase1(nodes: Node[], pr: Proposal): Promise<boolean> {\n    let consensusCount = 0;\n    const quorumLimit = Math.floor(nodes.length / 2) + 1;\n\n    // TASK: Implement acceptor commitment checks here\n    for (const node of nodes) {\n      const resp = await node.sendPrepare(pr);\n      if (resp.status === "committed") {\n        consensusCount++;\n      }\n    }\n\n    return consensusCount >= quorumLimit;\n  }\n}`
  );
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [isCompiling, setIsCompiling] = useState(false);

  useEffect(() => {
    // Timer calculation for timed MCQs
    if (["quiz", "midterm", "finalExam"].includes(assessmentType)) {
      const timer = setInterval(() => {
        setTimeRemainingSeconds(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setTimeoutTriggered(true);
            handleAutoSubmitOnTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [assessmentType]);

  // Handle words count matching
  useEffect(() => {
    if (assessmentType === "essay") {
      const words = essayText.trim().split(/\s+/).filter(Boolean).length;
      setWordCount(words);
    }
  }, [essayText, assessmentType]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectAnswer = (qId: string, optIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [qId]: optIndex
    }));
  };

  const handleAutoSubmitOnTimeout = () => {
    evaluateMultipleChoice();
  };

  const evaluateMultipleChoice = () => {
    setIsSubmitting(true);
    let correctCount = 0;
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount += 1;
      }
    });

    const finalPercent = Math.round((correctCount / questions.length) * 100);

    setTimeout(() => {
      if (assessmentType === "quiz") {
        storage.submitQuiz(course.id, finalPercent);
      } else if (assessmentType === "midterm") {
        storage.submitMidterm(course.id, finalPercent);
      } else if (assessmentType === "finalExam") {
        storage.submitFinalExam(course.id, finalPercent);
      }
      setIsPassed(finalPercent >= 80);
      setIsSubmitting(false);
    }, 1000);
  };

  const handleEssaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (wordCount < 100) {
      alert("Academic essays require a minimum threshold of 100 written words.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      storage.submitEssay(course.id, essayText);
      setIsSubmitting(false);
      setIsPassed(true); // Auto-graders approve instantly for client reviews
    }, 1200);
  };

  const handleCompilerExecute = () => {
    setIsCompiling(true);
    setConsoleLogs(["[info] Starting cargo builds under LLVM targets.", "[info] Checking source tree invariants for safety."]);
    
    setTimeout(() => {
      setConsoleLogs(prev => [...prev, "[warn] Optimization parameters ignored for diagnostic trace."]);
    }, 500);

    setTimeout(() => {
      // Analyze syntax simple check for compilers
      if (codeSnippet.includes("consensusCount >= quorumLimit")) {
        setConsoleLogs(prev => [
          ...prev,
          "[success] Compiled Paxos proposer state safely.",
          "[test] Executing TestSuite ConsensusQuorums (14 units)",
          "[test] Test 1: Node failures recovery -> PASSED",
          "[test] Test 2: Concurrent proposer elections -> PASSED",
          "[test] Test 14: Network bifurcation isolation check -> PASSED",
          "[compiler] Outputs check complete. Clean compilation."
        ]);
      } else {
        setConsoleLogs(prev => [
          ...prev,
          "[error] Compilation failed. Missing consensus quorum safety boundaries (index mismatch).",
          "[compiler] Exit code 1."
        ]);
      }
      setIsCompiling(false);
    }, 1500);
  };

  const handleCodingSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      storage.submitCoding(course.id, codeSnippet);
      setIsSubmitting(false);
      setIsPassed(true);
    }, 1200);
  };

  return (
    <div id="assessment-console" className="bg-gray-900 text-white min-h-screen py-10 font-sans border-t-2 border-[#C9A227]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Header toolbar */}
        <div className="flex justify-between items-center border-b border-gray-800 pb-6 mb-8 text-xs">
          <button
            id="assess-close-btn"
            onClick={onClose}
            className="flex items-center gap-1.5 text-gray-400 hover:text-white uppercase tracking-wider font-semibold cursor-pointer"
          >
            <ChevronLeft size={16} />
            <span>Abandon Terminal</span>
          </button>
          
          <div className="text-center font-serif">
            <span className="text-[#C9A227] tracking-widest uppercase block text-[9px] font-bold">Veridien Assessment Portal</span>
            <span className="text-sm font-semibold">{course.title}</span>
          </div>

          <div className="text-right font-mono">
            {["quiz", "midterm", "finalExam"].includes(assessmentType) && (
              <span className={`text-sm px-3 py-1.5 border ${
                timeRemainingSeconds < 120 ? "border-red-500/50 bg-red-500/10 text-red-400 animate-pulse" : "border-gray-700 text-gray-200"
              }`}>
                Time: {formatTimer(timeRemainingSeconds)}
              </span>
            )}
            {assessmentType === "essay" && (
              <span className="text-gray-400 text-xs">{wordCount} / 300 words</span>
            )}
            {assessmentType === "coding" && (
              <span className="text-green-400 text-xs flex items-center gap-1">
                <Cpu size={14} /> Rust 1.80 Compiler Active
              </span>
            )}
          </div>
        </div>

        {/* Dynamic Display Area */}
        {isPassed !== null ? (
          
          /* VIEW RESULTS SUCCESS/FAIL */
          <div className="bg-gray-800/60 border border-[#C9A227]/30 p-12 text-center max-w-2xl mx-auto space-y-6">
            <div className="flex justify-center">
              {isPassed ? (
                <CheckCircle size={64} className="text-[#C9A227] stroke-[1]" />
              ) : (
                <AlertTriangle size={64} className="text-red-500 stroke-[1]" />
              )}
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-bold">
                {isPassed ? "Academic Rubric Validated" : "Deficiency Registered"}
              </h3>
              <p className="text-gray-400 text-sm font-light max-w-md mx-auto">
                {isPassed
                  ? "Your performance successfully satisfies Veridien standards. Your grade records have been securely written to the local university registers."
                  : "Your performance fell short of the strict 80% passing standard. You must review the required weekly readings list and complete this session again."}
              </p>
            </div>

            <div className="pt-4 space-x-4">
              <button
                onClick={onClose}
                className="bg-[#C9A227] hover:bg-[#b08d20] text-[#0B1F3A] font-semibold tracking-wider text-xs uppercase px-8 py-3.5 rounded-xs cursor-pointer"
              >
                Return to Syllabus Dashboard
              </button>
            </div>
          </div>

        ) : (

          /* RENDER ACTIVE ASSESSMENTS PANEL */
          <div className="space-y-8">
            
            {/* MULTIPLE CHOICE FORM */}
            {["quiz", "midterm", "finalExam"].includes(assessmentType) && (
              <div className="space-y-8">
                
                <div className="bg-gray-800/40 p-6 border-l-2 border-[#C9A227] text-xs leading-loose font-light text-gray-300">
                  ⚠️ <strong>Rule Book:</strong> Answers must align strictly with the specified lecture transcripts. Incorrect choice selections deduct zero weights, but achieving less than 80% marks total triggers a deficiency status.
                </div>

                {questions.map((q, idx) => (
                  <div key={q.id} className="bg-gray-800/20 border border-gray-800 p-8 rounded-sm space-y-6">
                    <span className="font-mono text-[#C9A227] text-xs font-semibold block uppercase">Question {idx + 1} of {questions.length}</span>
                    <h4 className="font-serif text-base tracking-relaxed">{q.question}</h4>
                    
                    <div className="grid grid-cols-1 gap-3.5 pt-2">
                      {q.options.map((opt, optIndex) => (
                        <button
                          key={optIndex}
                          id={`question-${idx}-option-${optIndex}`}
                          onClick={() => handleSelectAnswer(q.id, optIndex)}
                          className={`w-full text-left p-4 text-xs transition-all border flex items-center justify-between cursor-pointer ${
                            selectedAnswers[q.id] === optIndex
                              ? "bg-white/10 text-white border-[#C9A227]"
                              : "bg-transparent text-gray-400 border-gray-800 hover:border-gray-700 hover:text-white"
                          }`}
                        >
                          <span>{opt}</span>
                          {selectedAnswers[q.id] === optIndex && (
                            <span className="w-1.5 h-1.5 bg-[#C9A227] rounded-full" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Submission container */}
                <div className="pt-6 text-right">
                  <button
                    id="assess-submit-mcq"
                    onClick={evaluateMultipleChoice}
                    disabled={isSubmitting || Object.keys(selectedAnswers).length < questions.length}
                    className={`bg-[#C9A227] hover:bg-[#b08d20] text-[#0B1F3A] font-semibold tracking-widest text-xs uppercase px-10 py-4.5 rounded-xs cursor-pointer ${
                      Object.keys(selectedAnswers).length < questions.length ? "opacity-40 cursor-not-allowed" : ""
                    }`}
                  >
                    {isSubmitting ? "Submitting exam..." : "Lock in & Compile Exam Sheet"}
                  </button>
                </div>

              </div>
            )}

            {/* CRITICAL TREATISE ESSAY FORM */}
            {assessmentType === "essay" && (
              <form onSubmit={handleEssaySubmit} className="space-y-6">
                
                <div className="bg-gray-800/40 p-6 border-l-2 border-[#C9A227] text-xs space-y-2 font-light text-gray-300 leading-relaxed">
                  <p><strong>Writing Command:</strong> Design an rigorous critical evaluation describing how the selected topic impacts current mathematical research paradigms.</p>
                  <p><strong>Rigor standard:</strong> Minimal threshold: 100 words length. Essays are compiled and automatically evaluated by Veridien's text verification software.</p>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] tracking-wider uppercase font-bold text-gray-400">Treatise Submission Box</label>
                  <textarea
                    id="essay-textarea"
                    rows={12}
                    value={essayText}
                    onChange={(e) => setEssayText(e.target.value)}
                    className="w-full bg-black/40 border border-gray-800 p-6 font-mono text-xs text-gray-200 focus:outline-hidden focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] leading-relaxed"
                  />
                </div>

                <div className="flex justify-between items-center text-xs text-gray-400 font-mono">
                  <span>Words written: <strong className={wordCount < 100 ? "text-amber-500" : "text-[#C9A227]"}>{wordCount}</strong> / 300 maximum</span>
                  <button
                    id="essay-submit-btn"
                    type="submit"
                    disabled={isSubmitting || wordCount < 100}
                    className={`bg-[#C9A227] hover:bg-[#b08d20] text-[#0B1F3A] font-semibold tracking-widest text-xs uppercase px-8 py-4 cursor-pointer ${
                      wordCount < 100 ? "opacity-40 cursor-not-allowed" : ""
                    }`}
                  >
                    {isSubmitting ? "Registering feedback..." : "Submit to Faculty Review"}
                  </button>
                </div>

              </form>
            )}

            {/* SYSTEMS CODING TERMINAL */}
            {assessmentType === "coding" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Editor column */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                  <div className="space-y-2 flex-grow">
                    <div className="bg-gray-800 px-4 py-2 flex justify-between items-center text-xs font-mono border-b border-gray-700">
                      <span className="text-[#C9A227] font-semibold uppercase tracking-wider text-[10px]/snug flex items-center gap-1.5">
                        <TerminalSquare size={13} /> consensus.rs (Paxos proposer node)
                      </span>
                    </div>
                    <textarea
                      id="coding-textarea"
                      rows={16}
                      value={codeSnippet}
                      onChange={(e) => setCodeSnippet(e.target.value)}
                      className="w-full bg-black/50 border border-gray-800 p-4 font-mono text-xs text-green-400 focus:outline-hidden focus:border-[#C9A227] focus:ring-1 focus:ring-[#C9A227] leading-loose h-[450px]"
                    />
                  </div>

                  <div className="flex justify-between items-center gap-4">
                    <button
                      id="coding-compile-btn"
                      onClick={handleCompilerExecute}
                      disabled={isCompiling}
                      className="bg-transparent hover:bg-gray-800 border border-gray-700 hover:border-white px-5 py-3 text-xs tracking-wider uppercase font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <RefreshCw size={14} className={isCompiling ? "animate-spin text-[#C9A227]" : ""} />
                      <span>{isCompiling ? "Compiling source..." : "Run Compiler Suite"}</span>
                    </button>

                    <button
                      id="coding-submit-btn"
                      onClick={handleCodingSubmit}
                      disabled={isSubmitting || isCompiling}
                      className="bg-[#C9A227] hover:bg-[#b08d20] text-[#0B1F3A] font-semibold tracking-widest text-xs uppercase px-6 py-3 cursor-pointer"
                    >
                      {isSubmitting ? "Validating tests..." : "Log Completed Results"}
                    </button>
                  </div>
                </div>

                {/* Shell diagnostic column */}
                <div className="lg:col-span-5 bg-black border border-gray-800/80 p-6 flex flex-col justify-between font-mono text-xs rounded-sm h-[530px]">
                  <div className="space-y-4 h-full overflow-y-auto">
                    <span className="text-[10px] tracking-wider uppercase font-bold text-gray-500 block pb-2 border-b border-gray-900/60 flex items-center gap-1">
                      <Terminal size={12} className="text-gray-400" /> CLI Terminal Outputs
                    </span>
                    
                    <div className="space-y-2">
                      {consoleLogs.length === 0 ? (
                        <p className="text-gray-600 italic">No output logs loaded. Click &quot;Run Compiler Suite&quot; to compile source algorithms and run test suites.</p>
                      ) : (
                        consoleLogs.map((log, idx) => {
                          const isError = log.includes("[error]");
                          const isSuccess = log.includes("[success]");
                          const isTest = log.includes("[test]");
                          let color = "text-gray-400";
                          if (isError) color = "text-red-500";
                          if (isSuccess) color = "text-green-500";
                          if (isTest) color = "text-sky-400 font-semibold";
                          return (
                            <p key={idx} className={`${color} leading-relaxed font-mono`}>
                              {log}
                            </p>
                          );
                        })
                      )}
                    </div>
                  </div>

                  <div className="border-t border-gray-900 pt-3 text-[10px] text-gray-600 flex justify-between select-none font-sans">
                    <span>Active Target: x86_64-unknown-linux-gnu</span>
                    <span>No locks registered</span>
                  </div>

                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
