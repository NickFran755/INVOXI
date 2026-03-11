/* ============================================
   INVOXI — Dashboard Stats & Charts
   ============================================ */

const Dashboard = {
  async getStats() {
    const session = await Auth.getSession();
    const uid = session.user.id;
    const now = new Date();
    const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];

    // Fetch all invoices for user
    const { data: invoices, error } = await sb
      .from('invoices')
      .select('id, status, total, issue_date, client_id')
      .eq('user_id', uid);
    if (error) throw error;

    // CA du mois (paid invoices this month)
    const revenueMonth = (invoices || [])
      .filter(i => i.status === 'paid' && i.issue_date >= firstOfMonth)
      .reduce((sum, i) => sum + (i.total || 0), 0);

    // CA total (all paid invoices)
    const revenueTotal = (invoices || [])
      .filter(i => i.status === 'paid')
      .reduce((sum, i) => sum + (i.total || 0), 0);

    // En attente (sent)
    const pending = (invoices || []).filter(i => i.status === 'sent');
    const pendingCount = pending.length;

    // Impayés (overdue)
    const overdueAmount = (invoices || [])
      .filter(i => i.status === 'overdue')
      .reduce((sum, i) => sum + (i.total || 0), 0);

    // Clients actifs (unique client_ids)
    const activeClients = new Set((invoices || []).map(i => i.client_id).filter(Boolean)).size;

    // Status breakdown for donut
    const statusCounts = { draft: 0, sent: 0, paid: 0, overdue: 0 };
    (invoices || []).forEach(i => {
      if (statusCounts[i.status] !== undefined) statusCounts[i.status]++;
    });

    // Revenue by month (last 6 months) for bar chart
    const monthlyRevenue = [];
    for (let m = 5; m >= 0; m--) {
      const d = new Date(now.getFullYear(), now.getMonth() - m, 1);
      const start = d.toISOString().split('T')[0];
      const end = new Date(d.getFullYear(), d.getMonth() + 1, 0).toISOString().split('T')[0];
      const label = d.toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' });
      const total = (invoices || [])
        .filter(i => i.status === 'paid' && i.issue_date >= start && i.issue_date <= end)
        .reduce((sum, i) => sum + (i.total || 0), 0);
      monthlyRevenue.push({ label, total });
    }

    return {
      revenueMonth,
      revenueTotal,
      pendingCount,
      overdueAmount,
      activeClients,
      statusCounts,
      monthlyRevenue
    };
  },

  async getRecentInvoices(limit = 5) {
    const { data, error } = await sb
      .from('invoices')
      .select('id, invoice_number, status, total, issue_date, clients(name, company_name)')
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw error;
    return data || [];
  }
};
