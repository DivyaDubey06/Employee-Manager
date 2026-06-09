'use client';

import React, { useState } from 'react';
import { useAuth, ReviewData } from '../context/AuthContext';
import { Star, Award, TrendingUp, ShieldCheck, HelpCircle, FileText } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';

export const PerformanceView: React.FC = () => {
  const { reviews, employees, currentRole, currentUser, addReview } = useAuth();
  
  // Appraisals history
  const [selectedRevieweeId, setSelectedRevieweeId] = useState('emp-6');
  const [showAddReview, setShowAddReview] = useState(false);

  // Form State
  const [technicalSkills, setTechnicalSkills] = useState(4);
  const [communication, setCommunication] = useState(4);
  const [teamwork, setTeamwork] = useState(4);
  const [problemSolving, setProblemSolving] = useState(4);
  const [leadership, setLeadership] = useState(3);
  const [timeManagement, setTimeManagement] = useState(4);
  const [adaptability, setAdaptability] = useState(4);
  const [innovation, setInnovation] = useState(4);
  
  const [strengths, setStrengths] = useState('');
  const [improvement, setImprovement] = useState('');
  const [goals, setGoals] = useState('');
  const [recommendPromotion, setRecommendPromotion] = useState(false);
  const [recommendTraining, setRecommendTraining] = useState(false);
  const [comments, setComments] = useState('');
  const [period, setPeriod] = useState('Q2-2026');

  // Skill vectors names
  const skillFields = [
    { label: 'Technical Skills', val: technicalSkills, set: setTechnicalSkills },
    { label: 'Communication', val: communication, set: setCommunication },
    { label: 'Teamwork', val: teamwork, set: setTeamwork },
    { label: 'Problem Solving', val: problemSolving, set: setProblemSolving },
    { label: 'Leadership', val: leadership, set: setLeadership },
    { label: 'Time Management', val: timeManagement, set: setTimeManagement },
    { label: 'Adaptability', val: adaptability, set: setAdaptability },
    { label: 'Innovation', val: innovation, set: setInnovation },
  ];

  // Filters based on Role
  const isManagerOrAdmin = currentRole === 'SUPER_ADMIN' || currentRole === 'ADMIN' || currentRole === 'MANAGER' || currentRole === 'TEAM_LEAD';

  // Selected reviewee appraisal records
  const targetReviews = reviews.filter(r => r.revieweeId === selectedRevieweeId);
  const employeeDetails = employees.find(e => e.id === selectedRevieweeId);

  // Calculate live score
  const liveAvg = parseFloat(((
    technicalSkills + communication + teamwork + problemSolving +
    leadership + timeManagement + adaptability + innovation
  ) / 8).toFixed(2));

  const getLiveGrade = (score: number) => {
    if (score >= 4.5) return { label: 'EXCELLENT', color: 'text-emerald-500 bg-emerald-50' };
    if (score >= 3.5) return { label: 'GOOD', color: 'text-sage-dark bg-sage/15' };
    if (score >= 2.5) return { label: 'AVERAGE', color: 'text-amber-500 bg-amber-50' };
    return { label: 'NEEDS IMPROVEMENT', color: 'text-accent-coral bg-accent-coral/15' };
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    addReview({
      revieweeId: selectedRevieweeId,
      reviewerId: currentUser?.id || 'emp-4',
      reviewerName: currentUser?.name || 'David Miller',
      technicalSkills,
      communication,
      teamwork,
      problemSolving,
      leadership,
      timeManagement,
      adaptability,
      innovation,
      strengths,
      improvement,
      goals,
      recommendPromotion,
      recommendTraining,
      comments,
      period
    });

    // Reset and close
    setStrengths('');
    setImprovement('');
    setGoals('');
    setComments('');
    setShowAddReview(false);
  };

  // Render Star Picker
  const renderStarPicker = (currentVal: number, setter: (v: number) => void) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setter(star)}
            className="focus:outline-none cursor-pointer"
          >
            <Star className={`w-5 h-5 ${
              star <= currentVal ? 'text-accent-gold fill-accent-gold' : 'text-slate-200'
            } transition-colors`} />
          </button>
        ))}
      </div>
    );
  };

  // Render Static Star Display
  const renderStarsStatic = (rating: number) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className={`w-3.5 h-3.5 ${
            star <= rating ? 'text-accent-gold fill-accent-gold' : 'text-slate-200'
          }`} />
        ))}
      </div>
    );
  };

  // Chart data for historical grades
  const reviewGrowthData = targetReviews.slice().reverse().map(r => ({
    period: r.period,
    score: r.overallScore
  }));

  // Fallback for visual chart if empty
  const defaultChartData = [
    { period: 'Q3-2025', score: 4.10 },
    { period: 'Q4-2025', score: 4.35 },
    { period: 'Q1-2026', score: 4.60 },
  ];

  return (
    <div className="space-y-6 page-transition">
      {/* Target Selector */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-sage-light/20 pb-3">
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-slate-500 mr-2">Employee Target Profile:</label>
          <select
            value={selectedRevieweeId}
            onChange={(e) => setSelectedRevieweeId(e.target.value)}
            className="text-xs font-bold bg-white text-slate-700 p-2 rounded-xl border border-sage-light focus:outline-none focus:ring-1 focus:ring-sage shadow-sm"
          >
            {employees.map(e => (
              <option key={e.id} value={e.id}>{e.name} ({e.designation})</option>
            ))}
          </select>
        </div>

        {isManagerOrAdmin && (
          <button
            onClick={() => setShowAddReview(true)}
            className="bg-sage hover:bg-sage-dark text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <TrendingUp className="w-4 h-4" /> Conduct Appraisal
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance details (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {targetReviews.map((rev) => (
            <div key={rev.id} className="glass-card p-6 rounded-3xl border border-sage-light/20 space-y-4">
              {/* Header */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 leading-tight">Review Period: {rev.period}</h4>
                  <span className="text-[10px] text-slate-400 font-semibold mt-1 block">Evaluated by manager {rev.reviewerName} on {rev.date}</span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-slate-800 block heading-outfit leading-none">{rev.overallScore}</span>
                  <span className={`text-[8px] font-bold px-2 py-0.5 rounded mt-1.5 inline-block uppercase tracking-wider ${
                    getLiveGrade(rev.overallScore).color
                  }`}>
                    {rev.grade}
                  </span>
                </div>
              </div>

              {/* Skills rating list */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-2">
                {[
                  { name: 'Technical', val: rev.technicalSkills },
                  { name: 'Comm.', val: rev.communication },
                  { name: 'Teamwork', val: rev.teamwork },
                  { name: 'Problem Solv.', val: rev.problemSolving },
                  { name: 'Leadership', val: rev.leadership },
                  { name: 'Time Mgmt.', val: rev.timeManagement },
                  { name: 'Adaptability', val: rev.adaptability },
                  { name: 'Innovation', val: rev.innovation },
                ].map((s, i) => (
                  <div key={i} className="bg-slate-50/50 p-2.5 rounded-2xl border border-slate-100 flex flex-col justify-between h-[58px]">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block leading-none">{s.name}</span>
                    <div className="flex flex-col gap-0.5 mt-1">
                      <span className="text-xs font-bold text-slate-700">{s.val} Stars</span>
                      {renderStarsStatic(s.val)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Strengths & Improvement sections */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                <div className="bg-sage-light/10 border border-sage-light/20 p-4 rounded-2xl space-y-1">
                  <h5 className="font-bold text-sage-dark flex items-center gap-1">🏆 Strengths & Achievements</h5>
                  <p className="text-slate-600 font-medium italic">"{rev.strengths}"</p>
                </div>
                <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl space-y-1">
                  <h5 className="font-bold text-slate-500 flex items-center gap-1">🎯 Areas for Improvement</h5>
                  <p className="text-slate-600 font-medium italic">"{rev.improvement}"</p>
                </div>
              </div>

              {/* Promotion / Training Recommendations */}
              <div className="flex gap-4 text-[10px] font-bold uppercase tracking-wider text-slate-500 border-t border-slate-100 pt-3">
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${rev.recommendPromotion ? 'bg-emerald-500' : 'bg-slate-200'}`}></span>
                  Promotion Recommendation: {rev.recommendPromotion ? 'YES' : 'NO'}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${rev.recommendTraining ? 'bg-amber-400' : 'bg-slate-200'}`}></span>
                  Training Recommended: {rev.recommendTraining ? 'YES' : 'NO'}
                </span>
              </div>
            </div>
          ))}

          {targetReviews.length === 0 && (
            <div className="glass-card p-12 rounded-3xl border border-slate-100 text-center text-xs text-slate-400">
              No performance reviews found for {employeeDetails?.name}.
            </div>
          )}
        </div>

        {/* Growth Trend visualizer (1 col) */}
        <div className="glass-card p-6 rounded-3xl border border-sage-light/20 flex flex-col justify-between h-[360px]">
          <div>
            <div className="flex items-center gap-2 border-b border-sage-light/20 pb-3 mb-4">
              <TrendingUp className="w-5 h-5 text-sage animate-pulse" />
              <h3 className="text-sm font-bold text-slate-800 heading-outfit">Appraisal Growth Trends</h3>
            </div>
            
            <div className="w-full h-[180px] mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={reviewGrowthData.length > 0 ? reviewGrowthData : defaultChartData}>
                  <XAxis dataKey="period" stroke="#A0AEC0" fontSize={10} tickLine={false} />
                  <YAxis domain={[0, 5]} stroke="#A0AEC0" fontSize={10} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                  <Line type="monotone" dataKey="score" name="Appraisal Score" stroke="#A8D5BA" strokeWidth={2.5} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-sage-light/20 p-3.5 rounded-2xl border border-sage-light/35 text-[10px] text-slate-500 leading-normal">
            💡 <strong>Evaluation Notice:</strong> Ratings are calculated as average scores from 8 core parameters, mapping back to organization hierarchy goals.
          </div>
        </div>
      </div>

      {/* Add Review Dialog Modal */}
      {showAddReview && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 mx-4 max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 heading-outfit">
              Conduct Performance Appraisal: {employeeDetails?.name}
            </h3>
            
            <form onSubmit={handleSubmitReview} className="space-y-4 text-slate-700">
              {/* Star grids */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 border-b border-slate-100 pb-4">
                {skillFields.map((field, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <span className="text-[11px] font-bold text-slate-600">{field.label}</span>
                    {renderStarPicker(field.val, field.set)}
                  </div>
                ))}
              </div>

              {/* Text areas */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500">Appraisal Period</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Q2-2026, Q3-2026"
                      value={period}
                      onChange={(e) => setPeriod(e.target.value)}
                      className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-sage"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500">Live Calculated Score</label>
                    <div className="w-full bg-slate-50 text-xs font-extrabold text-slate-800 rounded-xl px-3 py-2 border border-slate-100 flex justify-between items-center">
                      <span>{liveAvg} / 5.0</span>
                      <span className="text-[9px] uppercase">{getLiveGrade(liveAvg).label}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Key Strengths</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Describe main technical contributions and successes..."
                    value={strengths}
                    onChange={(e) => setStrengths(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-sage resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Areas for Improvement</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Focus areas to enhance skill indices..."
                    value={improvement}
                    onChange={(e) => setImprovement(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-sage resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Goals for Next Quarter</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Target deliverables and growth milestones..."
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-sage resize-none"
                  />
                </div>

                {/* Recommendations */}
                <div className="flex gap-4 items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs font-bold">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={recommendPromotion}
                      onChange={(e) => setRecommendPromotion(e.target.checked)}
                      className="rounded text-sage focus:ring-sage"
                    />
                    Recommend for Promotion
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={recommendTraining}
                      onChange={(e) => setRecommendTraining(e.target.checked)}
                      className="rounded text-sage focus:ring-sage"
                    />
                    Recommend Training
                  </label>
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddReview(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-sage hover:bg-sage-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md cursor-pointer"
                >
                  Publish Appraisal
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};
