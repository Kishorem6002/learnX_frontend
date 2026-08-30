import StatCard from '../dashboard/StatCard';
import { Code2, Target, Flame, Zap } from 'lucide-react';

export default function PracticeStats({ stats }) {
  if (!stats) return null;

  return (
    <div className="stat-cards-grid" style={{ marginBottom: '2rem' }}>
      <StatCard
        icon={Code2}
        iconBg="var(--primary-100)"
        iconColor="var(--primary-700)"
        value={`${stats.problemsSolved} Solved`}
        label="Total Coding Problems"
        trend="+14 this week"
        trendPositive={true}
      />

      <StatCard
        icon={Target}
        iconBg="#ecfdf5"
        iconColor="#047857"
        value={`${stats.accuracy}%`}
        label="First-Attempt Accuracy"
        trend="Top 5% precision"
        trendPositive={true}
      />

      <StatCard
        icon={Flame}
        iconBg="#fee2e2"
        iconColor="#ef4444"
        value={`${stats.currentStreak} Days 🔥`}
        label="Practice Habit Streak"
        trend="Keep it going!"
        trendPositive={true}
      />

      <StatCard
        icon={Zap}
        iconBg="var(--xp-gold-light)"
        iconColor="#b45309"
        value={`${stats.totalPracticeXP.toLocaleString()} XP`}
        label="Earned via Code Labs"
        trend="+150 XP today"
        trendPositive={true}
      />
    </div>
  );
}
