/* ============================================
   INVOXI — PDF Export (jsPDF)
   ============================================ */

const PDF = {
  generate(invoice, profile, client, items) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');
    const W = 210;
    const margin = 20;
    const contentW = W - margin * 2;
    let y = margin;

    // Colors
    const primary = [99, 102, 241];
    const dark = [15, 15, 19];
    const gray = [139, 139, 158];
    const text = [34, 34, 46];

    // ---- Header bar ----
    doc.setFillColor(...primary);
    doc.rect(0, 0, W, 8, 'F');

    y = 20;

    // ---- Logo / Company name ----
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...text);
    doc.text(profile?.company_name || profile?.full_name || 'Invoxi', margin, y);

    // ---- Invoice label ----
    doc.setFontSize(28);
    doc.setTextColor(...primary);
    doc.text('FACTURE', W - margin, y, { align: 'right' });
    y += 8;

    doc.setFontSize(10);
    doc.setTextColor(...gray);
    doc.text(invoice.invoice_number, W - margin, y, { align: 'right' });
    y += 14;

    // ---- Seller / Client columns ----
    const colLeft = margin;
    const colRight = W / 2 + 10;

    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primary);
    doc.text('DE', colLeft, y);
    doc.text('FACTURER A', colRight, y);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...text);

    // Seller
    const sellerLines = [];
    if (profile?.full_name) sellerLines.push(profile.full_name);
    if (profile?.company_name && profile.company_name !== profile.full_name) sellerLines.push(profile.company_name);
    if (profile?.address) sellerLines.push(profile.address);
    if (profile?.city || profile?.zip) sellerLines.push([profile.zip, profile.city].filter(Boolean).join(' '));
    if (profile?.country) sellerLines.push(profile.country);
    if (profile?.email) sellerLines.push(profile.email);
    if (profile?.phone) sellerLines.push(profile.phone);
    if (profile?.siret) sellerLines.push(`SIRET: ${profile.siret}`);
    if (profile?.vat_number) sellerLines.push(`TVA: ${profile.vat_number}`);

    let sellerY = y;
    sellerLines.forEach(line => {
      doc.text(line, colLeft, sellerY);
      sellerY += 4.5;
    });

    // Client
    const clientLines = [];
    if (client?.name) clientLines.push(client.name);
    if (client?.company_name) clientLines.push(client.company_name);
    if (client?.address) clientLines.push(client.address);
    if (client?.city || client?.zip) clientLines.push([client.zip, client.city].filter(Boolean).join(' '));
    if (client?.country) clientLines.push(client.country);
    if (client?.email) clientLines.push(client.email);

    let clientY = y;
    clientLines.forEach(line => {
      doc.text(line, colRight, clientY);
      clientY += 4.5;
    });

    y = Math.max(sellerY, clientY) + 8;

    // ---- Dates row ----
    doc.setFillColor(245, 245, 247);
    doc.roundedRect(margin, y, contentW, 12, 2, 2, 'F');

    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...gray);
    doc.text('Date d\'émission', margin + 4, y + 5);
    doc.text('Date d\'échéance', margin + 60, y + 5);
    doc.text('Statut', margin + 120, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...text);
    doc.text(formatDateFr(invoice.issue_date), margin + 4, y + 9.5);
    doc.text(formatDateFr(invoice.due_date), margin + 60, y + 9.5);

    const statusLabels = { draft: 'Brouillon', sent: 'Envoyée', paid: 'Payée', overdue: 'En retard' };
    doc.text(statusLabels[invoice.status] || invoice.status, margin + 120, y + 9.5);

    y += 20;

    // ---- Items Table Header ----
    doc.setFillColor(...primary);
    doc.roundedRect(margin, y, contentW, 8, 1, 1, 'F');
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text('Description', margin + 4, y + 5.5);
    doc.text('Qté', margin + 105, y + 5.5, { align: 'right' });
    doc.text('Prix unit.', margin + 130, y + 5.5, { align: 'right' });
    doc.text('Total', margin + contentW - 4, y + 5.5, { align: 'right' });
    y += 10;

    // ---- Items Rows ----
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...text);
    doc.setFontSize(9);

    items.forEach((item, i) => {
      if (y > 260) {
        doc.addPage();
        y = margin;
      }

      if (i % 2 === 0) {
        doc.setFillColor(250, 250, 252);
        doc.rect(margin, y - 1, contentW, 8, 'F');
      }

      const lineTotal = (item.quantity || 0) * (item.unit_price || 0);
      doc.text(item.description || '', margin + 4, y + 4);
      doc.text(String(item.quantity || 0), margin + 105, y + 4, { align: 'right' });
      doc.text(money(item.unit_price || 0), margin + 130, y + 4, { align: 'right' });
      doc.text(money(lineTotal), margin + contentW - 4, y + 4, { align: 'right' });
      y += 8;
    });

    y += 4;

    // ---- Totals ----
    const totalsX = margin + contentW - 70;
    doc.setDrawColor(230, 230, 235);
    doc.line(totalsX, y, margin + contentW, y);
    y += 6;

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...gray);
    doc.text('Sous-total HT', totalsX, y);
    doc.setTextColor(...text);
    doc.text(money(invoice.subtotal || 0), margin + contentW - 4, y, { align: 'right' });
    y += 6;

    doc.setTextColor(...gray);
    doc.text(`TVA (${invoice.vat_rate || 0}%)`, totalsX, y);
    doc.setTextColor(...text);
    doc.text(money(invoice.vat_amount || 0), margin + contentW - 4, y, { align: 'right' });
    y += 2;

    doc.setDrawColor(230, 230, 235);
    doc.line(totalsX, y, margin + contentW, y);
    y += 6;

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primary);
    doc.text('Total TTC', totalsX, y);
    doc.text(money(invoice.total || 0), margin + contentW - 4, y, { align: 'right' });
    y += 12;

    // ---- Notes ----
    if (invoice.notes) {
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...gray);
      doc.text('Notes', margin, y);
      y += 4;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...text);
      const noteLines = doc.splitTextToSize(invoice.notes, contentW);
      doc.text(noteLines, margin, y);
      y += noteLines.length * 4 + 4;
    }

    if (invoice.payment_terms) {
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...gray);
      doc.text('Conditions de paiement', margin, y);
      y += 4;
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...text);
      const termLines = doc.splitTextToSize(invoice.payment_terms, contentW);
      doc.text(termLines, margin, y);
      y += termLines.length * 4 + 4;
    }

    // ---- IBAN ----
    if (profile?.iban) {
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...gray);
      doc.text('IBAN', margin, y);
      y += 4;
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...text);
      doc.text(profile.iban, margin, y);
    }

    // ---- Footer bar ----
    doc.setFillColor(...primary);
    doc.rect(0, 289, W, 8, 'F');
    doc.setFontSize(7);
    doc.setTextColor(255, 255, 255);
    doc.text('Généré par Invoxi — invoxi.app', W / 2, 293.5, { align: 'center' });

    return doc;
  },

  download(invoice, profile, client, items) {
    const doc = this.generate(invoice, profile, client, items);
    doc.save(`${invoice.invoice_number}.pdf`);
  },
};

function money(n) {
  return Number(n).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}

function formatDateFr(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('fr-FR');
}
