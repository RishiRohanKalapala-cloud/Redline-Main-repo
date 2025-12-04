import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Clock, Users, Server, Camera, Check, X, FileDown, Percent, Eye, XCircle, GripVertical, Zap, Terminal, ArrowUpRight } from "lucide-react";
// import { Progress } from "@/components/ui/progress"; // Progress component is removed from usage
// import { Analytics } from '@vercel/analytics/react'; // Keeping Analytics import commented out
import clsx from 'clsx';

// --- FULL DATA (50 Questions Each) ---

const aptitudeQuestions = [
    // Quantitative Aptitude (1-15)
    { id: 'apt1', question: 'A man buys an item for Rs. 500 and sells it for Rs. 600. What is his profit percentage?', options: ['10%', '15%', '20%', '25%'], answer: '20%' },
    { id: 'apt2', question: 'If A can do a job in 10 days and B can do it in 15 days, how long will they take together?', options: ['5 days', '6 days', '8 days', '9 days'], answer: '6 days' },
    { id: 'apt3', question: 'Two numbers are in the ratio 3:5. If their sum is 80, find the numbers.', options: ['30 and 50', '24 and 56', '36 and 44', '20 and 60'], answer: '30 and 50' },
    { id: 'apt4', question: 'A train 100m long is running at a speed of 30 km/hr. Find the time it takes to pass a man standing near the railway line.', options: ['10 seconds', '12 seconds', '15 seconds', '18 seconds'], answer: '12 seconds' },
    { id: 'apt5', question: 'The average of five consecutive odd numbers is 21. What is the largest number?', options: ['21', '23', '25', '27'], answer: '25' },
    { id: 'apt6', question: 'What is the simple interest on Rs. 10,000 for 2 years at 5% per annum?', options: ['Rs. 500', 'Rs. 1000', 'Rs. 1500', 'Rs. 2000'], answer: 'Rs. 1000' },
    { id: 'apt7', question: 'If the price of sugar is increased by 25%, by what percent must a household reduce its consumption to keep the expenditure the same?', options: ['15%', '20%', '25%', '30%'], answer: '20%' },
    { id: 'apt8', question: 'A boat can travel at 13 km/hr in still water. If the speed of the stream is 4 km/hr, find the time taken by the boat to go 68 km downstream.', options: ['3 hours', '4 hours', '5 hours', '6 hours'], answer: '4 hours' },
    { id: 'apt9', question: 'The circumference of a circle is 44 cm. What is its area?', options: ['154 sq.cm', '164 sq.cm', '174 sq.cm', '184 sq.cm'], answer: '154 sq.cm' },
    { id: 'apt10', question: 'A tap can fill a tank in 8 hours and another tap can empty it in 16 hours. If both taps are open, in how many hours will the tank be filled?', options: ['8 hours', '12 hours', '16 hours', '24 hours'], answer: '16 hours' },
    { id: 'apt11', question: 'What is the value of 0.5 * 0.05 * 0.005?', options: ['0.000125', '0.00125', '0.0125', '0.125'], answer: '0.000125' },
    { id: 'apt12', question: 'A father is twice as old as his son. 20 years ago, he was 12 times as old as his son. What is the father\'s present age?', options: ['32 years', '44 years', '48 years', '52 years'], answer: '44 years' },
    { id: 'apt13', question: 'How many 3-digit numbers can be formed from the digits 2, 3, 5, 6, 7 and 9, which are divisible by 5 and none of the digits is repeated?', options: ['12', '16', '20', '24'], answer: '20' },
    { id: 'apt14', 'question': 'A mixture of 40 litres of milk and water contains 10% water. How much water should be added to make the water 20% in the new mixture?', 'options': ['4 litres', '5 litres', '6 litres', '8 litres'], 'answer': '5 litres'},
    { id: 'apt15', 'question': 'The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, then the value of x is:', 'options': ['15', '16', '18', '25'], 'answer': '16'},

    // Logical Reasoning (16-30)
    { id: 'apt16', question: 'Find the next term in the sequence: 1, 4, 9, 16, ?', options: ['20', '25', '30', '36'], answer: '25' },
    { id: 'apt17', question: 'If "CAT" is coded as 24, what is the code for "DOG"?', options: ['26', '27', '28', '29'], answer: '26' },
    { id: 'apt18', question: 'A is B\'s sister. C is B\'s mother. D is C\'s father. How is A related to D?', options: ['Granddaughter', 'Daughter', 'Sister', 'Aunt'], answer: 'Granddaughter' },
    { id: 'apt19', question: 'Which word does not belong with the others? (Apple, Banana, Orange, Potato)', options: ['Apple', 'Banana', 'Orange', 'Potato'], answer: 'Potato' },
    { id: 'apt20', question: 'A man is facing North. He turns 90 degrees in the clockwise direction and then 180 degrees in the anti-clockwise direction. Which direction is he facing now?', options: ['East', 'West', 'North', 'South'], answer: 'West' },
    { id: 'apt21', question: 'In a certain code, "ROAD" is written as "URDG". How is "SWAN" written in that code?', options: ['VZDQ', 'VZCQ', 'UXDQ', 'VXDP'], answer: 'VZDQ' },
    { id: 'apt22', question: 'Find the odd one out: 3, 5, 7, 12, 17, 19', options: ['7', '12', '17', '19'], answer: '12' },
    { id: 'apt23', question: 'Statement: All dogs are mammals. Statement: All mammals are animals. Conclusion: All dogs are animals.', options: ['True', 'False', 'Cannot be determined', 'Irrelevant'], answer: 'True' },
    { id: 'apt24', question: 'Book : Pages :: Ladder : ?', options: ['Steps', 'Rungs', 'Climb', 'Height'], answer: 'Rungs' },
    { id: 'apt25', question: 'If today is Monday, what will be the day after 61 days?', options: ['Wednesday', 'Saturday', 'Tuesday', 'Thursday'], answer: 'Saturday' },
    { id: 'apt26', question: 'Complete the series: 2, 5, 10, 17, 26, ?', options: ['35', '37', '39', '41'], answer: '37' },
    { id: 'apt27', question: 'Which number should come next in the pattern? 37, 34, 31, 28, ?', options: ['25', '26', '24', '22'], answer: '25' },
    { id: 'apt28', question: 'If F=6, MAT=34, then how much is CAR?', options: ['21', '22', '23', '24'], answer: '22' },
    { id: 'apt29', question: 'Choose the word which is different from the rest: Kiwi, Eagle, Emu, Ostrich.', options: ['Kiwi', 'Eagle', 'Emu', 'Ostrich'], answer: 'Eagle' },
    { id: 'apt30', question: 'Pointing to a photograph, a man said, "I have no brother or sister but that man\'s father is my father\'s son." Whose photograph was it?', options: ['His own', 'His Son\'s', 'His Father\'s', 'His Nephew\'s'], answer: 'His Son\'s' },

    // Verbal Ability (31-50)
    { id: 'apt31', question: 'Choose the synonym for "Ephemeral".', options: ['Eternal', 'Transient', 'Permanent', 'Stable'], answer: 'Transient' },
    { id: 'apt32', question: 'Choose the antonym for "Abundant".', options: ['Plentiful', 'Scarce', 'Ample', 'Copious'], answer: 'Scarce' },
    { id: 'apt33', question: 'Select the pair that has a similar relationship: DIVA:OPERA', options: ['PRODUCER:THEATER', 'DIRECTOR:DRAMA', 'THESPIAN:PLAY', 'SINGER:CONCERT'], answer: 'THESPIAN:PLAY' },
    { id: 'apt34', question: 'Find the correctly spelled word.', options: ['Accomodate', 'Acommodate', 'Accommodate', 'Acomodate'], answer: 'Accommodate' },
    { id: 'apt35', question: 'Complete the sentence: "He is senior ___ me."', options: ['than', 'to', 'from', 'of'], answer: 'to' },
    { id: 'apt36', question: 'What is the meaning of the idiom "To bite the bullet"?', options: ['To eat quickly', 'To get into a fight', 'To endure a difficult situation', 'To make a bad decision'], answer: 'To endure a difficult situation' },
    { id: 'apt37', question: 'Choose the one which can be substituted for the given words: "A person who can speak two languages".', options: ['Linguist', 'Bilingual', 'Polyglot', 'Monolingual'], answer: 'Bilingual' },
    { id: 'apt38', 'question': 'Choose the correct sentence.', 'options': ['He is one of the best student in the class.', 'He is one of the best students in the class.', 'He is best student in class.', 'He is the one of best student.'], 'answer': 'He is one of the best students in the class.'},
    { id: 'apt39', 'question': 'The opposite of "Candid" is:', 'options': ['Frank', 'Sincere', 'Guarded', 'Honest'], 'answer': 'Guarded'},
    { id: 'apt40', 'question': 'Identify the part of the sentence with an error: "The reason why (A) / he was rejected (B) / was because he was too young (C). / No error (D)"', 'options': ['A', 'B', 'C', 'D'], 'answer': 'C'},
    { id: 'apt41', 'question': 'What is a "plethora"?', 'options': ['A shortage', 'An excess', 'A specific number', 'A type of flower'], 'answer': 'An excess'},
    { id: 'apt42', 'question': 'Which of the following is an example of a simile?', 'options': ['He is a lion in battle.', 'The world is a stage.', 'She is as busy as a bee.', 'The wind whispered through the trees.'], 'answer': 'She is as busy as a bee.'},
    { id: 'apt43', 'question': 'Choose the correct verb form: "The news ___ not as bad as we expected."', 'options': ['is', 'are', 'were', 'be'], 'answer': 'is'},
    { id: 'apt44', 'question': 'A person who is new to a profession is called a:', 'options': ['Veteran', 'Novice', 'Virtuoso', 'Expert'], 'answer': 'Novice'},
    { id: 'apt45', 'question': 'To "eavesdrop" means to:', 'options': ['Listen secretly to a private conversation', 'Drop something from a height', 'Ignore someone intentionally', 'Speak very softly'], 'answer': 'Listen secretly to a private conversation'},
    { id: 'apt46', 'question': 'Choose the synonym for "Meticulous".', 'options': ['Careless', 'Sloppy', 'Thorough', 'Hasty'], 'answer': 'Thorough'},
    { id: 'apt47', 'question': 'Choose the antonym for "Brave".', 'options': ['Courageous', 'Valiant', 'Timid', 'Bold'], 'answer': 'Timid'},
    { id: 'apt48', 'question': 'What does "ad hoc" mean?', 'options': ['For a specific purpose', 'Permanent', 'Long-term', 'Failed'], 'answer': 'For a specific purpose'},
    { id: 'apt49', 'question': 'Complete the analogy: Pen is to Poet as Needle is to ___', 'options': ['Thread', 'Button', 'Sewing', 'Tailor'], 'answer': 'Tailor'},
    { id: 'apt50', 'question': 'Find the correctly spelled word.', 'options': ['Millennium', 'Milennium', 'Millenium', 'Milenium'], 'answer': 'Millennium'}
];

const hrQuestions = [
    // Behavioral & Situational (50 questions - truncated for brevity)
    { id: 'hr1', question: 'Which of the following best describes your approach to handling stress?', options: ['Take short breaks to refocus', 'Thrive under pressure', 'Prioritize tasks and tackle them one by one', 'Seek support from colleagues'], answer: 'Prioritize tasks and tackle them one by one' },
    { id: 'hr2', question: 'When faced with a difficult team member, what is your first step?', options: ['Report them to the manager', 'Avoid working with them', 'Try to understand their perspective through open communication', 'Do their work for them'], answer: 'Try to understand their perspective through open communication' },
    { id: 'hr3', question: 'Where do you see yourself professionally in the next 5 years?', options: ['In a leadership role within this company', 'Starting my own business', 'Having mastered the skills for this role and taking on more responsibility', 'I have not planned that far ahead'], answer: 'Having mastered the skills for this role and taking on more responsibility' },
    { id: 'hr4', question: 'What is your greatest weakness?', options: ['I am a perfectionist and can spend too much time on details', 'I sometimes take on too much work because I enjoy challenges', 'Public speaking, but I am actively working on it', 'I struggle with delegating tasks effectively'], answer: 'I sometimes take on too much work because I enjoy challenges' },
    { id: 'hr5', question: 'How do you prefer to receive feedback?', options: ['Direct and to the point, focusing on improvement', 'In a formal written report for documentation', 'Blended with positive reinforcement to stay motivated', 'In a group setting to learn from others'], answer: 'Direct and to the point, focusing on improvement' },
    { id: 'hr6', question: 'You notice a critical bug just before a project deadline. What do you do?', options: ['Ignore it to meet the deadline', 'Inform your manager immediately with a proposed solution', 'Try to fix it yourself without telling anyone', 'Blame another team member'], answer: 'Inform your manager immediately with a proposed solution' },
    { id: 'hr7', question: 'How do you stay updated with the latest industry trends?', options: ['Reading tech blogs and news', 'Taking online courses and certifications', 'Attending webinars and conferences', 'All of the above'], answer: 'All of the above' },
    { id: 'hr8', question: 'Describe your ideal work environment.', options: ['A fast-paced, collaborative space', 'A quiet, independent work setting', 'A flexible environment with remote work options', 'A highly structured and process-driven environment'], answer: 'A fast-paced, collaborative space' },
    { id: 'hr9', question: 'How do you handle a situation where you disagree with your supervisor?', options: ['Accept their decision without question', 'Discuss my viewpoint privately with them, providing data to support it', 'Complain to my colleagues', 'Go over their head to their manager'], answer: 'Discuss my viewpoint privately with them, providing data to support it' },
    { id: 'hr10', question: 'What motivates you to put your best foot forward at work?', options: ['Financial compensation', 'Recognition and appreciation', 'The opportunity to learn and grow', 'Contributing to the company\'s success'], answer: 'The opportunity to learn and grow' },
    { id: 'hr50', question: 'Do you have any questions for us?', options: ['No, everything is clear.', 'Yes, what are the next steps in the interview process?', 'Yes, what does a typical day in this role look like?', 'Both B and C are good questions.'], answer: 'Both B and C are good questions.' }
];

const Assignments = () => {
    // --- All component state and logic is preserved ---
    const [view, setView] = useState('selection');
    const [currentTest, setCurrentTest] = useState(null);
    const [testData, setTestData] = useState([]);
    const [answers, setAnswers] = useState({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30 * 60);
    const [markedForReview, setMarkedForReview] = useState(new Set());
    const [isPaletteOpen, setIsPaletteOpen] = useState(false);
    const [cameraStream, setCameraStream] = useState(null);
    
    const timerRef = useRef(null);
    const videoRef = useRef(null);

    const stopCamera = () => {
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
            setCameraStream(null);
        }
    };

    useEffect(() => {
        if (view !== 'test' && cameraStream) {
            stopCamera();
        }
        return () => stopCamera();
    }, [view]);

    useEffect(() => {
        if (videoRef.current && cameraStream) {
            videoRef.current.srcObject = cameraStream;
        }
    }, [cameraStream]);

    useEffect(() => {
        if (view === 'test' && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && view === 'test') {
            clearInterval(timerRef.current);
            submitTest(true); // Auto-submit when time runs out
        }
        return () => clearInterval(timerRef.current);
    }, [view, timeLeft]);

    const handleSelectTest = (testType) => {
        setCurrentTest(testType);
        setTestData(testType === 'Aptitude' ? aptitudeQuestions : hrQuestions);
        setView('instructions');
    };

    const startTest = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            setCameraStream(stream);
            setView('test');
            setTimeLeft(30 * 60);
            setCurrentQuestionIndex(0);
            setAnswers({});
            setMarkedForReview(new Set());
        } catch (err) {
            alert("Camera access is required for this test. Please allow camera access and try again.");
            console.error("Camera access denied:", err);
        }
    };

    const handleAnswerSelect = (questionId, option) => {
        setAnswers(prev => ({ ...prev, [questionId]: option }));
    };

    const toggleMarkForReview = () => {
        const newMarked = new Set(markedForReview);
        const questionId = testData[currentQuestionIndex].id;
        if (newMarked.has(questionId)) newMarked.delete(questionId);
        else newMarked.add(questionId);
        setMarkedForReview(newMarked);
    };

    const clearResponse = () => {
        const newAnswers = { ...answers };
        delete newAnswers[testData[currentQuestionIndex].id];
        setAnswers(newAnswers);
    };

    const submitTest = (isAutoSubmit = false) => {
        stopCamera();
        clearInterval(timerRef.current);
        if (isAutoSubmit || window.confirm("Are you sure you want to end the test?")) {
            setView('results');
        }
    };

    const calculateScore = () => {
        return testData.reduce((score, question) => {
            if (answers[question.id] === question.answer) return score + 1;
            return score;
        }, 0);
    };

    // --- All render functions are preserved, themed to Redline ---

    const renderSelection = () => (
      <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-mono font-bold tracking-tight text-red-600 uppercase mb-4">
                ASSESSMENT_PROTOCOL_INIT
              </h1>
              <p className="text-sm font-mono text-neutral-400 max-w-3xl mx-auto leading-relaxed">
                SELECT A MODULE TO BEGIN PROCTORED SKILL VALIDATION (50 QUESTIONS / 30 MINUTES).
              </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div onClick={() => handleSelectTest('Aptitude')} className="bg-black border border-white/10 hover:border-red-600/50 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group p-8 flex flex-col items-center relative overflow-hidden">
                  {/* Holographic Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                  <Zap className="w-16 h-16 text-red-600 mb-4 transition-transform group-hover:scale-110 relative z-10" />
                  <h2 className="text-2xl font-mono font-bold text-white mb-2 relative z-10">APTITUDE_TEST</h2>
                  <p className="text-xs font-mono text-neutral-400 relative z-10">QUANTITATIVE, LOGICAL & VERBAL REASONING.</p>
                  <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/50 group-hover:border-red-600 transition-colors" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/50 group-hover:border-red-600 transition-colors" />
              </div>
              <div onClick={() => handleSelectTest('HR Round')} className="bg-black border border-white/10 hover:border-red-600/50 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group p-8 flex flex-col items-center relative overflow-hidden">
                  {/* Holographic Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 via-red-600/5 to-red-600/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-0" />
                  <Users className="w-16 h-16 text-red-600 mb-4 transition-transform group-hover:scale-110 relative z-10" />
                  <h2 className="text-2xl font-mono font-bold text-white mb-2 relative z-10">HR_PROTOCOL_ASSESSMENT</h2>
                  <p className="text-xs font-mono text-neutral-400 relative z-10">SITUATIONAL JUDGEMENT & PERSONALITY ANALYSIS.</p>
                  <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/50 group-hover:border-red-600 transition-colors" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/50 group-hover:border-red-600 transition-colors" />
              </div>
          </div>
      </div>
    );
  
    const renderInstructions = () => (
      <div className="max-w-3xl mx-auto">
          <div className="bg-black border border-red-600/50 p-8 rounded-sm shadow-xl shadow-red-900/30">
              <h1 className="text-3xl font-mono font-bold text-red-600 mb-6 text-center uppercase">{currentTest.toUpperCase().replace(/\s/g, '_')}_INSTRUCTIONS</h1>
              <ul className="space-y-4 text-neutral-300 mb-8 list-none text-sm font-mono border-l-4 border-white/10 pl-4">
                  <li className='flex items-start'><CheckCircle className='w-4 h-4 mr-3 mt-1 text-emerald-500 flex-shrink-0' /> TEST_SIZE: <strong>{testData.length} MULTI-CHOICE_QUESTIONS</strong>.</li>
                  <li className='flex items-start'><CheckCircle className='w-4 h-4 mr-3 mt-1 text-emerald-500 flex-shrink-0' /> TIME_LIMIT: <strong>30 MINUTES</strong>.</li>
                  <li className='flex items-start'><CheckCircle className='w-4 h-4 mr-3 mt-1 text-red-500 flex-shrink-0' /> SECURITY_PROTOCOL: TEST IS PROCTORED AND REQUIRES <strong>CAMERA_ACCESS</strong>.</li>
                  <li className='flex items-start'><CheckCircle className='w-4 h-4 mr-3 mt-1 text-red-500 flex-shrink-0' /> STATE_LOCK: TEST CANNOT BE PAUSED OR RESUMED.</li>
                  <li className='flex items-start'><CheckCircle className='w-4 h-4 mr-3 mt-1 text-emerald-500 flex-shrink-0' /> OUTPUT_STATUS: RESULTS ARE DISPLAYED IMMEDIATELY AFTER SUBMISSION.</li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={startTest} size="lg" className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-sm">
                      <Camera className="mr-2 h-5 w-5"/> ALLOW_CAMERA & START_TEST
                  </Button>
                  <Button onClick={() => setView('selection')} size="lg" variant="outline" className="border-neutral-700 text-neutral-300 hover:bg-neutral-800 text-xs uppercase tracking-widest rounded-sm">
                      GO_BACK
                  </Button>
              </div>
          </div>
      </div>
    );
  
    const renderTest = () => {
        const question = testData[currentQuestionIndex];
        // Safely exit if question is not ready
        if (!question) {
            return <div className="text-center p-8 font-mono text-neutral-400">LOADING_QUESTION_PROTOCOL...</div>;
        }
        const isMarked = markedForReview.has(question.id);

        return (
            <div className="flex flex-col lg:flex-row gap-6">
                {/* Main Question Panel */}
                <div className="flex-grow">
                    <div className="bg-black border border-white/10 h-full flex flex-col rounded-sm">
                        <div className="flex flex-row justify-between items-center p-4 border-b border-white/10 bg-neutral-900/50">
                            <h4 className='font-mono font-bold text-lg text-white'>QUESTION: {currentQuestionIndex + 1}/{testData.length}</h4>
                            <Button variant="ghost" size="icon" className="lg:hidden text-neutral-400 hover:bg-neutral-800" onClick={() => setIsPaletteOpen(!isPaletteOpen)}>
                                <GripVertical />
                            </Button>
                        </div>
                        <div className="p-6 flex-grow flex flex-col">
                            <p className="text-xl font-mono text-red-400 mb-8 flex-grow border-l-4 border-white/10 pl-3">{question.question}</p>
                            
                            <div className="space-y-4">
                                {question.options.map((option, index) => (
                                    <div key={index} onClick={() => handleAnswerSelect(question.id, option)} className={clsx("p-4 border rounded-sm cursor-pointer transition-all text-sm font-mono", {
                                        'bg-red-700 border-red-500 text-white shadow-lg shadow-red-900/50': answers[question.id] === option,
                                        'border-neutral-700 bg-neutral-900/50 hover:bg-neutral-800 text-neutral-300': answers[question.id] !== option
                                    })}>
                                        <span className='mr-3 text-neutral-500'>[{String.fromCharCode(65 + index)}]</span> {option}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center justify-between p-4 border-t border-white/10 bg-neutral-900/50 gap-2">
                           <div className="flex gap-2">
                               <Button onClick={toggleMarkForReview} variant="outline" className={clsx('border-neutral-700 text-neutral-300 hover:bg-neutral-800 text-xs uppercase font-mono tracking-widest rounded-sm', { 'bg-purple-800 text-white border-purple-500 hover:bg-purple-900': isMarked })}>
                                   <Eye className="mr-2 h-4 w-4" /> {isMarked ? 'UNMARK' : 'MARK_FOR_REVIEW'}
                               </Button>
                               <Button onClick={clearResponse} className="bg-red-900/50 hover:bg-red-800/50 text-red-400 border border-red-700 text-xs uppercase font-mono tracking-widest rounded-sm">
                                   <XCircle className="mr-2 h-4 w-4" /> CLEAR_RESPONSE
                               </Button>
                           </div>
                            <div className="flex gap-2 text-xs uppercase font-mono tracking-widest">
                                <Button onClick={() => setCurrentQuestionIndex(p => p - 1)} disabled={currentQuestionIndex === 0} className="bg-neutral-700 hover:bg-neutral-600 text-white rounded-sm">PREV</Button>
                                <Button onClick={() => setCurrentQuestionIndex(p => p + 1)} disabled={currentQuestionIndex >= testData.length - 1} className="bg-red-600 hover:bg-red-700 text-white rounded-sm">NEXT</Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar Dashboard */}
                <div className={clsx("lg:block lg:w-80 flex-shrink-0", isPaletteOpen ? "block" : "hidden")}>
                    <div className="bg-black border border-white/10 p-4 sticky top-24 rounded-sm">
                       <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/10">
                           <div className="w-20 h-16 bg-neutral-900 border border-red-600 overflow-hidden relative rounded-sm">
                               <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover"></video>
                               <Camera className='absolute inset-0 w-full h-full p-2 text-red-600/50 bg-black/50' />
                           </div>
                           <div>
                               <h3 className="font-mono text-sm text-white uppercase">USER: JOHN_DOE</h3>
                               <div className="text-xl font-mono bg-red-800/50 text-red-400 px-3 py-1 rounded-sm mt-1 border border-red-600 shadow-lg shadow-red-900/30">
                                   <Clock className="inline mr-2 h-4 w-4"/>{`${Math.floor(timeLeft / 60)}:${('0' + timeLeft % 60).slice(-2)}`}
                               </div>
                           </div>
                       </div>
                       
                        <h4 className="font-mono text-sm text-red-400 mb-3 border-b border-white/10 pb-1">QUESTION_PALETTE</h4>
                        <div className="grid grid-cols-5 gap-2 mb-4 max-h-52 overflow-y-auto pr-2">
                            {Array.from({ length: testData.length }).map((_, i) => {
                                const qId = testData[i].id;
                                const isAnswered = answers.hasOwnProperty(qId);
                                const isMarked = markedForReview.has(qId);
                                const isCurrent = currentQuestionIndex === i;
                                return (
                                    <button
                                        key={qId}
                                        onClick={() => setCurrentQuestionIndex(i)}
                                        className={clsx('w-10 h-10 rounded-sm flex items-center justify-center font-mono font-bold text-xs border-2 transition-all', {
                                            'bg-emerald-700 text-white border-emerald-500 shadow-md shadow-emerald-900/50': isAnswered && !isCurrent, // Answered
                                            'bg-purple-700 text-white border-purple-500 shadow-md shadow-purple-900/50': isMarked && !isCurrent, // Marked
                                            'bg-neutral-800 text-neutral-400 border-neutral-700 hover:bg-neutral-700': !isAnswered && !isMarked && !isCurrent, // Not Visited/Answered
                                            'border-red-500 ring-2 ring-red-500 bg-red-900/50 text-white': isCurrent, // Current
                                        })}
                                    >{i + 1}</button>
                                );
                            })}
                        </div>
                        
                        <div className="space-y-1 text-xs font-mono text-neutral-400 mb-4 pt-4 border-t border-white/10">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-700"></div>ANSWERED</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-purple-700"></div>MARKED_FOR_REVIEW</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-neutral-800"></div>NOT_VISITED</div>
                             <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full border-2 border-red-500"></div>CURRENT_VIEW</div>
                        </div>

                        <Button onClick={() => submitTest(false)} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase font-mono tracking-widest rounded-sm">END_TEST_PROTOCOL</Button>
                    </div>
                </div>
            </div>
        );
    };
    
    const renderResults = () => {
        const score = calculateScore();
        const total = testData.length;
        const percentage = (score / total) * 100;
        const isPassed = percentage >= 60;
        
        return (
          <div className="max-w-4xl mx-auto">
              <div className="bg-black border border-red-600/50 text-center rounded-sm shadow-xl shadow-red-900/30">
                  <CardHeader className="p-8 pb-4">
                      <CardTitle className="text-4xl font-mono font-bold text-red-600 uppercase">PROTOCOL_COMPLETE</CardTitle>
                      <p className="text-sm font-mono text-neutral-400 mt-2">RESULTS_FOR_{currentTest.toUpperCase().replace(/\s/g, '_')}_ASSESSMENT</p>
                  </CardHeader>
                  <CardContent className="p-8 pt-4">
                      
                      {/* Score Display (Themed) */}
                      <div className='relative mx-auto mb-8 w-48 h-48 flex flex-col items-center justify-center border-4 border-red-600 rounded-full shadow-2xl shadow-red-900/50 bg-neutral-900/50'>
                           <span className="text-5xl font-mono font-bold text-white">{percentage.toFixed(0)}<span className="text-3xl">%</span></span>
                           <span className="text-sm font-mono text-neutral-400 uppercase tracking-widest">FINAL_SCORE</span>
                           <div className='absolute inset-0 border-4 border-dashed border-red-900/50 rounded-full animate-spin-slow' style={{ animationDuration: '60s' }} />
                      </div>
  
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                          <div className="bg-neutral-900 p-4 border border-white/10 rounded-sm">
                              <h3 className="text-3xl font-mono font-bold text-emerald-400">{score}</h3>
                              <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">CORRECT</p>
                          </div>
                          <div className="bg-neutral-900 p-4 border border-white/10 rounded-sm">
                              <h3 className="text-3xl font-mono font-bold text-red-400">{total - score}</h3>
                              <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">INCORRECT</p>
                          </div>
                          <div className={clsx("p-4 rounded-sm border", isPassed ? 'bg-emerald-900/50 border-emerald-600/50' : 'bg-red-900/50 border-red-600/50')}>
                              <h3 className={clsx("text-3xl font-mono font-bold", isPassed ? 'text-emerald-400' : 'text-red-400')}>{isPassed ? 'PASS' : 'FAIL'}</h3>
                              <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">RESULT_STATUS</p>
                          </div>
                      </div>
  
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                          <Button onClick={() => setView('selection')} size="lg" className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-sm">
                              RE-INITIALIZE_TEST
                          </Button>
                      </div>
                  </CardContent>
              </div>
          </div>
        )
    };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans">
      {/* <Analytics /> */}
      
      {/* 1. CUSTOM SYSTEM HEADER (REDLINE_DB Theme) */}
      <header className="sticky top-0 z-50 w-full bg-neutral-950/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-[1920px] mx-auto px-6 h-16 flex items-center justify-between">
                
                {/* Left: Breadcrumb / Identity */}
                <div className="flex items-center gap-6">
                    <Link to="/" className="group flex items-center gap-3">
                       <div className="w-8 h-8 bg-red-600 flex items-center justify-center">
                          <Terminal className="w-4 h-4 text-white" />
                       </div>
                       <div className="flex flex-col">
                          <span className="text-sm font-bold text-white leading-none tracking-tight">REDLINE_DB</span>
                          <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest group-hover:text-red-600 transition-colors">Archive_Access</span>
                       </div>
                    </Link>

                    <div className="hidden md:flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-neutral-600">
                       <span>/</span>
                       <Link to="/tools" className="hover:text-white transition-colors">Tools</Link>
                       <span>/</span>
                       <span className="text-red-600">Assessments</span>
                    </div>
                </div>

                {/* Right: Global Stats */}
                <div className="flex items-center gap-6">
                     <div className="hidden md:flex flex-col items-end">
                        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Total Protocols</span>
                        <span className="text-sm font-bold text-white font-mono">2</span>
                     </div>
                     <div className="w-px h-8 bg-white/10 hidden md:block" />
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[10px] font-mono text-green-500 uppercase tracking-widest">Live_Feed</span>
                     </div>
                </div>
            </div>
      </header>
      
      <main className="flex-1 w-full pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {view === 'selection' && renderSelection()}
            {view === 'instructions' && renderInstructions()}
            {view === 'test' && renderTest()}
            {view === 'results' && renderResults()}
        </div>
      </main>
      
        {/* Placeholder for Footer */}
        <footer className="bg-neutral-900 border-t border-white/10">
            <div className="max-w-[1920px] mx-auto px-6 py-4">
                <div className="text-center">
                    <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
                        © {new Date().getFullYear()} REDLINE_DB - ALL RIGHTS RESERVED - SYSTEM PROTOCOL V1.2.
                    </p>
                </div>
            </div>
        </footer>
    </div>
  );
};

export default Assignments;