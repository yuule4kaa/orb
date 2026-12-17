import { supabase } from './supabase.js'

// Разбирает путь вида '/products', '/products/123', '/bookings/abc'
function parsePath(path) {
  const clean = path.replace(/^\/+/, '').split('/')
  return { table: clean[0], id: clean[1] }
}

export async function api(path, options = {}) {
  const { table, id } = parsePath(path)
  const method = (options.method || 'GET').toUpperCase()
  const body = options.body

  let query

  if (method === 'GET') {
    query = supabase.from(table).select('*')
    if (id) query = query.eq('id', id)
    if (!id) query = query.order('id', { ascending: true })
  } else if (method === 'POST') {
    query = supabase.from(table).insert(body).select()
  } else if (method === 'PUT') {
    query = supabase.from(table).update(body).eq('id', id).select()
  } else if (method === 'DELETE') {
    query = supabase.from(table).delete().eq('id', id)
  } else {
    throw new Error(`Метод ${method} не поддерживается`)
  }

  const { data, error } = await query
  if (error) throw new Error(error.message)

  if (method === 'DELETE') return null
  if (method === 'GET' && id) return data?.[0] ?? null
  if (method === 'GET') return data ?? []
  return data?.[0] ?? null
}