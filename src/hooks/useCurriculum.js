// Curriculum data hooks — fetch subjects / chapters / topics from Supabase
// and shape them into the same camelCase / nested form the pages already
// expected when they were reading from the static src/data/ptb9th.js. The
// pages don't need to know whether the data came from a JS file or the DB.
//
// All four hooks return { data, loading, error }. They do their own
// in-effect cleanup (the `alive` flag) so a fast route change doesn't
// commit stale results.

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'


// ─── DB-row → UI-shape transformers ──────────────────────────────────────────
// One place where snake_case + flat columns become camelCase + nested
// objects. Touching these is enough to absorb future schema tweaks.

function mapSubject(row) {
  if (!row) return null
  return {
    id:       row.id,
    name:     row.name,
    icon:     row.icon,
    color:    row.color_hex,
    bg:       row.bg_hex,
    desc:     row.description,
    class:    row.class_level,
  }
}

function mapTopicCard(row) {
  // Lightweight shape — used inside chapter/subject lists for cards & badges.
  if (!row) return null
  return {
    id:        row.id,
    title:     row.title,
    order:     row.order_index ?? 0,
    animation: row.template_id
      ? { template: row.template_id, params: row.template_params || {} }
      : null,
    // Keep `hasAnim` for backward-compatible truthy checks in card UIs.
    hasAnim:   Boolean(row.template_id),
  }
}

function mapTopicFull(row) {
  // Full shape — used on the topic page itself.
  if (!row) return null
  return {
    id:        row.id,
    title:     row.title,
    exp:       row.explanation,
    formula:   row.formula_raw
      ? { raw: row.formula_raw, symbols: row.formula_symbols || [] }
      : null,
    example:   row.example,
    keyPoints: row.key_points || [],
    animation: row.template_id
      ? { template: row.template_id, params: row.template_params || {} }
      : null,
    hasAnim:   Boolean(row.template_id),
  }
}

function mapChapter(row) {
  if (!row) return null
  const topics = (row.topics || [])
    .slice()
    .sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0))
    .map(mapTopicCard)
  return {
    id:    row.id,
    title: row.title,
    order: row.order_index ?? 0,
    topics,
  }
}


// ─── useSubjects() — Dashboard ───────────────────────────────────────────────
// Returns every subject with its chapters and lightweight topic cards.
export function useSubjects() {
  const [subjects, setSubjects] = useState(null)
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)
    ;(async () => {
      const { data, error } = await supabase
        .from('subjects')
        .select(`
          *,
          chapters (
            *,
            topics ( id, title, order_index, template_id, template_params )
          )
        `)
        .order('order_index')

      if (!alive) return
      if (error) { setError(error); setSubjects([]); setLoading(false); return }

      const mapped = (data || []).map(s => ({
        ...mapSubject(s),
        chapters: (s.chapters || [])
          .slice()
          .sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0))
          .map(mapChapter),
      }))
      setSubjects(mapped)
      setLoading(false)
    })()
    return () => { alive = false }
  }, [])

  return { subjects, loading, error }
}


// ─── useSubject(id) — SubjectView ────────────────────────────────────────────
export function useSubject(id) {
  const [subject, setSubject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    if (!id) { setLoading(false); return }
    let alive = true
    setLoading(true)
    setError(null)
    ;(async () => {
      const { data, error } = await supabase
        .from('subjects')
        .select(`
          *,
          chapters (
            *,
            topics ( id, title, order_index, template_id, template_params )
          )
        `)
        .eq('id', id)
        .maybeSingle()

      if (!alive) return
      if (error) { setError(error); setLoading(false); return }
      if (!data)  { setSubject(null); setLoading(false); return }

      setSubject({
        ...mapSubject(data),
        chapters: (data.chapters || [])
          .slice()
          .sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0))
          .map(mapChapter),
      })
      setLoading(false)
    })()
    return () => { alive = false }
  }, [id])

  return { subject, loading, error }
}


// ─── useChapter(id) — ChapterView ────────────────────────────────────────────
// Returns the chapter (with topics) plus a back-reference to its subject.
export function useChapter(id) {
  const [chapter, setChapter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    if (!id) { setLoading(false); return }
    let alive = true
    setLoading(true)
    setError(null)
    ;(async () => {
      const { data, error } = await supabase
        .from('chapters')
        .select(`
          *,
          subject:subjects(*),
          topics ( id, title, order_index, template_id, template_params )
        `)
        .eq('id', id)
        .maybeSingle()

      if (!alive) return
      if (error) { setError(error); setLoading(false); return }
      if (!data)  { setChapter(null); setLoading(false); return }

      setChapter({
        ...mapChapter(data),
        subject: mapSubject(data.subject),
      })
      setLoading(false)
    })()
    return () => { alive = false }
  }, [id])

  return { chapter, loading, error }
}


// ─── useTopic(id) — TopicView ────────────────────────────────────────────────
// Returns the full topic + the parent chapter (with sibling topics for
// prev/next nav) + the parent subject (for breadcrumbs and badge colors).
export function useTopic(id) {
  const [topic,   setTopic]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    if (!id) { setLoading(false); return }
    let alive = true
    setLoading(true)
    setError(null)
    ;(async () => {
      const { data, error } = await supabase
        .from('topics')
        .select(`
          *,
          chapter:chapters (
            *,
            subject:subjects(*),
            topics ( id, title, order_index, template_id, template_params )
          )
        `)
        .eq('id', id)
        .maybeSingle()

      if (!alive) return
      if (error) { setError(error); setLoading(false); return }
      if (!data)  { setTopic(null); setLoading(false); return }

      setTopic({
        ...mapTopicFull(data),
        chapter: {
          ...mapChapter(data.chapter),
          subject: mapSubject(data.chapter?.subject),
        },
        subject: mapSubject(data.chapter?.subject),
      })
      setLoading(false)
    })()
    return () => { alive = false }
  }, [id])

  return { topic, loading, error }
}
