import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import type { Submission } from '../../types';
import './StreakCalendar.css';

interface StreakCalendarProps {
    submissions: Submission[];
}

export const StreakCalendar: React.FC<StreakCalendarProps> = ({ submissions }) => {
    const [value, setValue] = useState(new Date());
    const [hoveredDate, setHoveredDate] = useState<Date | null>(null);

    // Create a map of dates with submissions
    const submissionDates = new Set(
        submissions.map(sub => new Date(sub.submissionDate).toDateString())
    );

    const getSubmissionCountForDate = (date: Date) => {
        const dateStr = date.toDateString();
        return submissions.filter(sub =>
            new Date(sub.submissionDate).toDateString() === dateStr
        ).length;
    };

    const tileClassName = ({ date }: { date: Date }) => {
        const dateStr = date.toDateString();
        const hasSubmission = submissionDates.has(dateStr);
        const isToday = dateStr === new Date().toDateString();

        return `
      ${hasSubmission ? 'has-submission' : ''}
      ${isToday ? 'is-today' : ''}
    `;
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-6 shadow-glass animate-float"
        >
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                Streak Calendar
            </h3>

            <div className="streak-calendar-wrapper">
                <Calendar
                    onChange={(value) => setValue(value as Date)}
                    value={value}
                    tileClassName={tileClassName}
                    onClickDay={(date) => {
                        const count = getSubmissionCountForDate(date);
                        if (count > 0) {
                            setHoveredDate(date);
                        }
                    }}
                />
            </div>

            {hoveredDate && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 glass-card rounded-lg border border-neon-cyan"
                >
                    <p className="text-sm text-gray-400">
                        {hoveredDate.toLocaleDateString()}
                    </p>
                    <p className="text-neon-cyan font-bold">
                        {getSubmissionCountForDate(hoveredDate)} submission(s)
                    </p>
                </motion.div>
            )}
        </motion.div>
    );
};
