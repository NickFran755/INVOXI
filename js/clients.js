/* ============================================
   INVOXI — Clients CRUD
   ============================================ */

const Clients = {
  async getAll() {
    const { data, error } = await sb
      .from('clients')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await sb
      .from('clients')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async create(client) {
    const session = await Auth.getSession();
    const { data, error } = await sb
      .from('clients')
      .insert({ ...client, user_id: session.user.id })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, client) {
    const { data, error } = await sb
      .from('clients')
      .update(client)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await sb
      .from('clients')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },
};
