/**
 * IssueContext.js
 * Global context for issues with localStorage persistence.
 */

import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import DUMMY_ISSUES from '../data/dummyIssues';
import { STORAGE_KEY } from '../data/constants';

const IssueContext = createContext();

export const useIssues = () => useContext(IssueContext);

export const IssueProvider = ({ children }) => {
  const [issues, setIssues] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.length > 0 ? parsed : DUMMY_ISSUES;
      }
      return DUMMY_ISSUES;
    } catch {
      return DUMMY_ISSUES;
    }
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
  }, [issues]);

  // Add a new issue
  const addIssue = useCallback((issue) => {
    const id = 'IN' + (1000 + issues.length + 1);
    const newIssue = {
      ...issue,
      id,
      dateReported: new Date().toISOString().split('T')[0],
      status: 'Not Seen',
      timeline: {
        notSeen: new Date().toISOString().split('T')[0],
        underReview: null,
        workAllocated: null,
        workDone: null,
      },
      govNote: null,
    };
    setIssues(prev => [newIssue, ...prev]);
    return id;
  }, [issues.length]);

  // Update status
  const updateStatus = useCallback((issueId, newStatus) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id !== issueId) return issue;
      const today = new Date().toISOString().split('T')[0];
      const timeline = { ...issue.timeline };
      
      if (newStatus === 'Under Review' && !timeline.underReview) {
        timeline.underReview = today;
      }
      if (newStatus === 'Work Allocated') {
        if (!timeline.underReview) timeline.underReview = today;
        if (!timeline.workAllocated) timeline.workAllocated = today;
      }
      if (newStatus === 'Work Done') {
        if (!timeline.underReview) timeline.underReview = today;
        if (!timeline.workAllocated) timeline.workAllocated = today;
        if (!timeline.workDone) timeline.workDone = today;
      }

      return { ...issue, status: newStatus, timeline };
    }));
  }, []);

  // Add government note
  const addGovNote = useCallback((issueId, note) => {
    setIssues(prev => prev.map(issue =>
      issue.id === issueId ? { ...issue, govNote: note } : issue
    ));
  }, []);

  // Stats
  const stats = {
    total: issues.length,
    notSeen: issues.filter(i => i.status === 'Not Seen').length,
    underReview: issues.filter(i => i.status === 'Under Review').length,
    workAllocated: issues.filter(i => i.status === 'Work Allocated').length,
    resolved: issues.filter(i => i.status === 'Work Done').length,
  };

  return (
    <IssueContext.Provider value={{ issues, stats, addIssue, updateStatus, addGovNote }}>
      {children}
    </IssueContext.Provider>
  );
};
