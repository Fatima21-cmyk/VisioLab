import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useProgress(userId) {
  const [progress, setProgress] = useState({})

  useEffect(() => {
    if (!userId) return
    fetchProgress()
  }, [userId])

  const fetchProgress = async () => {
    const { data } = await supabase
      .from('student_progress')
      .select('*')
      .eq('user_id', userId)
    if (data) {
      const map = {}
      data.forEach(row => { map[row.experiment_id] = row })
      setProgress(map)
    }
  }

  const markCompleted = async (experimentId, reactionId = null) => {
    if (!userId) return
    const key = reactionId ? `${experimentId}_${reactionId}` : experimentId
    await supabase.from('student_progress').upsert({
      user_id: userId,
      experiment_id: key,
      completed: true,
      completed_at: new Date().toISOString()
    }, { onConflict: 'user_id,experiment_id' })
    await fetchProgress()
  }

  const isCompleted = (experimentId, reactionId = null) => {
    const key = reactionId ? `${experimentId}_${reactionId}` : experimentId
    return !!progress[key]?.completed
  }

  return { progress, markCompleted, isCompleted }
}
