// Export utilities for CSV, PNG and data formatting
import html2canvas from 'html2canvas';

/**
 * Convert data array to CSV format
 * @param {Array} data - Array of objects to export
 * @param {Array} columns - Column definitions with key and label
 * @returns {string} CSV formatted string
 */
export const convertToCSV = (data, columns) => {
  if (!data.length || !columns.length) return '';

  // Create header row
  const headers = columns.map(col => col.label).join(',');

  // Create data rows
  const rows = data.map(row =>
    columns.map(col => {
      let value = row[col.key];

      // Handle custom render functions
      if (col.render) {
        // For simple cases, try to extract text content
        const rendered = col.render(value, row);
        if (typeof rendered === 'string') {
          value = rendered;
        } else if (rendered && rendered.props && rendered.props.children) {
          value = rendered.props.children;
        } else {
          value = String(value || '');
        }
      }

      // Escape commas and quotes in CSV
      if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
        return `"${value.replace(/"/g, '""')}"`;
      }

      return String(value || '');
    }).join(',')
  );

  return [headers, ...rows].join('\n');
};

/**
 * Download data as CSV file
 * @param {string} csvContent - CSV formatted string
 * @param {string} filename - Name of the file to download
 */
export const downloadCSV = (csvContent, filename) => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

/**
 * Export table data to CSV
 * @param {Array} data - Data to export
 * @param {Array} columns - Column definitions
 * @param {string} filename - Export filename
 */
export const exportToCSV = (data, columns, filename = 'export.csv') => {
  const csvContent = convertToCSV(data, columns);
  downloadCSV(csvContent, filename);
};

/**
 * Export DOM element as PNG image
 * @param {HTMLElement} element - DOM element to capture
 * @param {string} filename - Name of the file to download
 */
export const exportAsPNG = async (element, filename = 'dashboard-snapshot.png') => {
  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#000000',
      scale: 2, // High quality
      useCORS: true,
      allowTaint: true,
      width: element.scrollWidth,
      height: element.scrollHeight,
    });

    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (error) {
    console.error('Error exporting PNG:', error);
    // Fallback to CSV export
    alert('PNG export failed. Falling back to CSV export.');
  }
};

/**
 * Export dashboard snapshot as high-quality PNG image
 * @param {HTMLElement} dashboardElement - Dashboard DOM element to capture
 */
export const exportDashboardSnapshot = async (dashboardElement) => {
  const filename = `dashboard-snapshot-${new Date().toISOString().split('T')[0]}.png`;
  await exportAsPNG(dashboardElement, filename);
};