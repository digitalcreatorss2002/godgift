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

  const custName = order.customer_name || userFallback?.name || 'Valued Customer';
  const custPhone = order.phone || userFallback?.phone || 'N/A';
  const custEmail = order.email || userFallback?.email || '';
  const custAddr = order.shipping_address || userFallback?.address || 'Pan-India Delivery';
  const isIntraState = custAddr.toLowerCase().includes('delhi');

  // Brand Header Band
  doc.setFillColor(250, 246, 240);
  doc.rect(0, 0, pageWidth, 128, 'F');

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(120, 53, 15);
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
  doc.text('GSTIN: 07AXWPP4421D1ZA  |  State Code: 07 (Delhi)', 40, 106);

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
  doc.text('PAYMENT & GST DETAILS', pageWidth / 2 + 20, cursorY);

  cursorY += 15;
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

  // Right column payment & GST supply details
  doc.setFontSize(9);
  doc.setTextColor(68, 64, 60);
  doc.text(`Payment Method: ${String(order.payment_method || 'COD').toUpperCase()}`, pageWidth / 2 + 20, cursorY);
  doc.text(`Payment Status: ${String(order.payment_status || 'PENDING').toUpperCase()}`, pageWidth / 2 + 20, cursorY + 15);
  doc.text(`Tax Regime: ${isIntraState ? 'Intra-State (CGST 9% + SGST 9%)' : 'Inter-State (IGST 18%)'}`, pageWidth / 2 + 20, cursorY + 30);

  const tableStartY = Math.max(addrBottomY + 34, cursorY + 54);

  const GST_RATE = 0.18;
  const items = Array.isArray(order.items) ? order.items : [];
  const rows = items.map((item, idx) => {
    const qty = Number(item.quantity || 1);
    const price = Number(item.price || 0);
    const lineTotal = qty * price;
    const taxableLine = lineTotal / (1 + GST_RATE);
    const gstLine = lineTotal - taxableLine;
    const sku = item.sku || `GGA-SKU-${item.product_id || idx + 1}`;
    return [
      idx + 1,
      item.product_name || 'Devotional Product',
      sku,
      qty,
      formatCurrency(taxableLine),
      formatCurrency(gstLine),
      formatCurrency(lineTotal)
    ];
  });

  if (rows.length === 0) {
    const fallbackTotal = Number(order.total_amount || 0);
    const fallbackTaxable = fallbackTotal / (1 + GST_RATE);
    const fallbackGst = fallbackTotal - fallbackTaxable;
    rows.push([
      1,
      'God Gift Arts Order Items',
      '-',
      1,
      formatCurrency(fallbackTaxable),
      formatCurrency(fallbackGst),
      formatCurrency(fallbackTotal)
    ]);
  }

  autoTable(doc, {
    startY: tableStartY,
    head: [['#', 'Item Description', 'SKU', 'Qty', 'Taxable Amt', 'GST (18%)', 'Total (Incl.)']],
    body: rows,
    theme: 'grid',
    headStyles: {
      fillColor: [120, 53, 15],
      textColor: 255,
      fontSize: 8,
      fontStyle: 'bold'
    },
    styles: {
      fontSize: 8,
      cellPadding: 6,
      textColor: [41, 37, 36]
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 24 },
      2: { cellWidth: 72 },
      3: { halign: 'center', cellWidth: 30 },
      4: { halign: 'right', cellWidth: 74 },
      5: { halign: 'right', cellWidth: 68 },
      6: { halign: 'right', cellWidth: 78, fontStyle: 'bold' }
    }
  });

  const finalY = (doc.lastAutoTable?.finalY || tableStartY + 60) + 18;
  const subtotal = Number(order.subtotal || order.total_amount || 0);
  const discount = Number(order.discount_amount || 0);
  const shipping = Number(order.shipping_fee || 0);
  const grandTotal = Number(order.total_amount || subtotal);

  // Net taxable & GST breakup calculated on net item value (incl. GST)
  const netItemsInclGst = Math.max(0, subtotal - discount);
  const taxableValue = netItemsInclGst / (1 + GST_RATE);
  const totalGst = netItemsInclGst - taxableValue;
  const halfGst = totalGst / 2;

  // Totals Summary Box
  const summaryX = pageWidth - 260;
  const boxHeight = (discount > 0 ? 16 : 0) + (isIntraState ? 16 : 0) + 126;
  doc.setFillColor(250, 250, 249);
  doc.setDrawColor(231, 229, 228);
  doc.roundedRect(summaryX, finalY, 220, boxHeight, 6, 6, 'FD');

  let sY = finalY + 18;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(87, 83, 78);

  doc.text('Items Total (Incl. GST):', summaryX + 12, sY);
  doc.text(formatCurrency(subtotal), pageWidth - 52, sY, { align: 'right' });

  if (discount > 0) {
    sY += 15;
    doc.setTextColor(4, 120, 87);
    doc.text('Discount Applied:', summaryX + 12, sY);
    doc.text(`-${formatCurrency(discount)}`, pageWidth - 52, sY, { align: 'right' });
  }

  sY += 15;
  doc.setTextColor(87, 83, 78);
  doc.text('Taxable Value (Excl. GST):', summaryX + 12, sY);
  doc.text(formatCurrency(taxableValue), pageWidth - 52, sY, { align: 'right' });

  if (isIntraState) {
    sY += 15;
    doc.text('CGST @ 9%:', summaryX + 12, sY);
    doc.text(formatCurrency(halfGst), pageWidth - 52, sY, { align: 'right' });
    sY += 15;
    doc.text('SGST @ 9%:', summaryX + 12, sY);
    doc.text(formatCurrency(halfGst), pageWidth - 52, sY, { align: 'right' });
  } else {
    sY += 15;
    doc.text('IGST @ 18%:', summaryX + 12, sY);
    doc.text(formatCurrency(totalGst), pageWidth - 52, sY, { align: 'right' });
  }

  sY += 15;
  doc.text('Shipping Fee:', summaryX + 12, sY);
  doc.text(shipping > 0 ? formatCurrency(shipping) : 'FREE', pageWidth - 52, sY, { align: 'right' });

  sY += 10;
  doc.setDrawColor(214, 211, 209);
  doc.line(summaryX + 12, sY, pageWidth - 52, sY);

  sY += 16;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(120, 53, 15);
  doc.text('Grand Total (Incl. GST):', summaryX + 12, sY);
  doc.text(formatCurrency(grandTotal), pageWidth - 52, sY, { align: 'right' });

  // Terms & Footer Note on Left
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(41, 37, 36);
  doc.text('Declaration & Terms:', 40, finalY + 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(120, 113, 108);
  doc.text('1. All prices are inclusive of applicable 18% GST.', 40, finalY + 30);
  doc.text('2. Handcrafted goods are inspected thoroughly before dispatch.', 40, finalY + 42);
  doc.text('3. Subject to New Delhi jurisdiction only.', 40, finalY + 54);
  doc.text('4. Computer-generated tax invoice; no physical signature required.', 40, finalY + 66);

  const safeFilename = `GodGiftArts_Invoice_${orderNumber.replace(/[^a-zA-Z0-9_-]/g, '')}.pdf`;
  doc.save(safeFilename);
}
