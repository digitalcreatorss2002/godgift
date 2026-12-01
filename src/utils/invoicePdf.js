import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

function formatCurrency(val) {
  const num = Number(val || 0);
  return 'Rs. ' + num.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

export function downloadOrderInvoicePDF(order, userFallback = null) {
  if (!order) return;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const orderNumber = order.order_number || `ORD-${order.id || '000'}`;
  const invoiceNumber = `INV-${orderNumber}`;
  const orderDate = order.created_at
    ? new Date(order.created_at).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    : new Date().toLocaleDateString('en-IN');

  const statusText = String(order.order_status || 'pending')
    .replace(/_/g, ' ')
    .toUpperCase();

  // Brand Header Band
  doc.setFillColor(250, 246, 240);
  doc.rect(0, 0, pageWidth, 128, 'F');

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(120, 53, 15); // amber-900
  doc.text('GOD GIFT ARTS', 40, 44);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(146, 64, 14);
  doc.text('HANDCRAFTED DEVOTIONAL & FESTIVE CREATIONS  |  SINCE 2006', 40, 60);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(68, 64, 60);
  doc.text('F-111, Bhagwan Nagar, Ashram, New Delhi - 110014, India', 40, 78);
  doc.text('Phone: +91 92116 72167 / +91 82874 21378  |  Email: godgiftarts1@gmail.com', 40, 91);
  doc.setFont('helvetica', 'bold');
  doc.text('GSTIN: 07AXWPP4421D1ZA', 40, 106);

  // Invoice Summary Box on Top Right
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(214, 211, 209);
  doc.roundedRect(pageWidth - 215, 24, 175, 88, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(146, 64, 14);
  doc.text('TAX INVOICE', pageWidth - 202, 42);

  doc.setFontSize(11);
  doc.setTextColor(28, 25, 23);
  doc.text(invoiceNumber, pageWidth - 202, 58);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(87, 83, 78);
  doc.text(`Order No: ${orderNumber}`, pageWidth - 202, 74);
  doc.text(`Order Date: ${orderDate}`, pageWidth - 202, 87);
  doc.text(`Status: ${statusText}`, pageWidth - 202, 100);

  // Customer & Billing Section
  let cursorY = 152;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(120, 113, 108);
  doc.text('BILLED & SHIPPED TO', 40, cursorY);
  doc.text('PAYMENT & ORDER DETAILS', pageWidth / 2 + 20, cursorY);

  cursorY += 15;
  const custName = order.customer_name || userFallback?.name || 'Valued Customer';
  const custPhone = order.phone || userFallback?.phone || 'N/A';
  const custEmail = order.email || userFallback?.email || '';
  const custAddr = order.shipping_address || userFallback?.address || 'Pan-India Delivery';

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(28, 25, 23);
  doc.text(custName, 40, cursorY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(68, 64, 60);
  const splitAddr = doc.splitTextToSize(String(custAddr), 230);
  doc.text(splitAddr, 40, cursorY + 14);

  const addrBottomY = cursorY + 14 + splitAddr.length * 12;
  doc.text(`Phone: ${custPhone}`, 40, addrBottomY + 2);
  if (custEmail) {
    doc.text(`Email: ${custEmail}`, 40, addrBottomY + 15);
  }

  // Right column payment details
  doc.setFontSize(9);
  doc.setTextColor(68, 64, 60);
  doc.text(`Payment Method: ${String(order.payment_method || 'COD').toUpperCase()}`, pageWidth / 2 + 20, cursorY);
  doc.text(`Payment Status: ${String(order.payment_status || 'PENDING').toUpperCase()}`, pageWidth / 2 + 20, cursorY + 15);
  doc.text('Place of Supply: New Delhi, India', pageWidth / 2 + 20, cursorY + 30);

  const tableStartY = Math.max(addrBottomY + 34, cursorY + 54);

  const items = Array.isArray(order.items) ? order.items : [];
  const rows = items.map((item, idx) => {
    const qty = Number(item.quantity || 1);
    const price = Number(item.price || 0);
    const lineTotal = qty * price;
    const sku = item.sku || `GGA-SKU-${item.product_id || idx + 1}`;
    return [
      idx + 1,
      item.product_name || 'Devotional Product',
      sku,
      qty,
      formatCurrency(price),
      formatCurrency(lineTotal)
    ];
  });

  if (rows.length === 0) {
    rows.push([1, 'God Gift Arts Order Items', '-', 1, formatCurrency(order.total_amount), formatCurrency(order.total_amount)]);
  }

  autoTable(doc, {
    startY: tableStartY,
    head: [['#', 'Item Description', 'SKU', 'Qty', 'Unit Price', 'Amount']],
    body: rows,
    theme: 'grid',
    headStyles: {
      fillColor: [120, 53, 15],
      textColor: 255,
      fontSize: 9,
      fontStyle: 'bold'
    },
    styles: {
      fontSize: 8.5,
      cellPadding: 7,
      textColor: [41, 37, 36]
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 28 },
      2: { cellWidth: 85 },
      3: { halign: 'center', cellWidth: 36 },
      4: { halign: 'right', cellWidth: 82 },
      5: { halign: 'right', cellWidth: 88, fontStyle: 'bold' }
    }
  });

  const finalY = (doc.lastAutoTable?.finalY || tableStartY + 60) + 18;
  const subtotal = Number(order.subtotal || order.total_amount || 0);
  const discount = Number(order.discount_amount || 0);
  const shipping = Number(order.shipping_fee || 0);
  const grandTotal = Number(order.total_amount || subtotal);

  // Totals Summary Box
  const summaryX = pageWidth - 240;
  doc.setFillColor(250, 250, 249);
  doc.setDrawColor(231, 229, 228);
  doc.roundedRect(summaryX, finalY, 200, discount > 0 ? 96 : 80, 6, 6, 'FD');

  let sY = finalY + 18;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(87, 83, 78);
  doc.text('Subtotal:', summaryX + 12, sY);
  doc.text(formatCurrency(subtotal), pageWidth - 52, sY, { align: 'right' });

  if (discount > 0) {
    sY += 16;
    doc.setTextColor(4, 120, 87);
    doc.text('Discount:', summaryX + 12, sY);
    doc.text(`-${formatCurrency(discount)}`, pageWidth - 52, sY, { align: 'right' });
  }

  sY += 16;
  doc.setTextColor(87, 83, 78);
  doc.text('Shipping Fee:', summaryX + 12, sY);
  doc.text(shipping > 0 ? formatCurrency(shipping) : 'FREE', pageWidth - 52, sY, { align: 'right' });

  sY += 12;
  doc.setDrawColor(214, 211, 209);
  doc.line(summaryX + 12, sY, pageWidth - 52, sY);

  sY += 16;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(120, 53, 15);
  doc.text('Grand Total:', summaryX + 12, sY);
  doc.text(formatCurrency(grandTotal), pageWidth - 52, sY, { align: 'right' });

  // Terms & Footer Note on Left
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(41, 37, 36);
  doc.text('Declaration & Terms:', 40, finalY + 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(120, 113, 108);
  doc.text('1. Handcrafted goods are inspected thoroughly before dispatch.', 40, finalY + 30);
  doc.text('2. Subject to New Delhi jurisdiction only.', 40, finalY + 42);
  doc.text('3. Computer-generated invoice; no physical signature required.', 40, finalY + 54);

  const safeFilename = `GodGiftArts_Invoice_${orderNumber.replace(/[^a-zA-Z0-9_-]/g, '')}.pdf`;
  doc.save(safeFilename);
}

