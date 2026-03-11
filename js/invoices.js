/* ============================================
   INVOXI — Invoices CRUD
   ============================================ */

const Invoices = {
  async getAll() {
    const { data, error } = await sb
      .from('invoices')
      .select('*, clients(name, company_name)')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await sb
      .from('invoices')
      .select('*, clients(name, company_name), invoice_items(*)')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async getNextNumber() {
    const year = new Date().getFullYear();
    const { data, error } = await sb
      .from('invoices')
      .select('invoice_number')
      .like('invoice_number', `INV-${year}-%`)
      .order('invoice_number', { ascending: false })
      .limit(1);

    if (error) throw error;

    if (data && data.length > 0) {
      const last = data[0].invoice_number;
      const num = parseInt(last.split('-')[2], 10) + 1;
      return `INV-${year}-${String(num).padStart(3, '0')}`;
    }
    return `INV-${year}-001`;
  },

  async create(invoice, items) {
    const session = await Auth.getSession();

    // Insert invoice
    const { data: inv, error: invErr } = await sb
      .from('invoices')
      .insert({ ...invoice, user_id: session.user.id })
      .select()
      .single();
    if (invErr) throw invErr;

    // Insert items
    if (items.length > 0) {
      const rows = items.map(item => ({ ...item, invoice_id: inv.id }));
      const { error: itemErr } = await sb
        .from('invoice_items')
        .insert(rows);
      if (itemErr) throw itemErr;
    }

    return inv;
  },

  async update(id, invoice, items) {
    // Update invoice
    const { error: invErr } = await sb
      .from('invoices')
      .update(invoice)
      .eq('id', id);
    if (invErr) throw invErr;

    // Delete old items then re-insert
    const { error: delErr } = await sb
      .from('invoice_items')
      .delete()
      .eq('invoice_id', id);
    if (delErr) throw delErr;

    if (items.length > 0) {
      const rows = items.map(item => ({ ...item, invoice_id: id }));
      const { error: itemErr } = await sb
        .from('invoice_items')
        .insert(rows);
      if (itemErr) throw itemErr;
    }
  },

  async updateStatus(id, status) {
    const { error } = await sb
      .from('invoices')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id);
    if (error) throw error;
  },

  async delete(id) {
    // Items first (FK constraint)
    await sb.from('invoice_items').delete().eq('invoice_id', id);
    const { error } = await sb.from('invoices').delete().eq('id', id);
    if (error) throw error;
  },
};
