import { PROFILE } from '../data/portfolioData';

/**
 * Checks whether the real PDF resume asset exists and is actually a PDF
 * (preventing SPA HTML fallbacks from being downloaded as corrupt .pdf files),
 * then triggers a real file download.
 */
export async function checkAndDownloadResume() {
  try {
    const response = await fetch(PROFILE.resumePath, {
      method: 'GET',
      cache: 'no-store',
    });

    if (!response.ok) {
      return { available: false, reason: 'missing' };
    }

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    const blob = await response.blob();

    // Verify PDF signature (%PDF-) so an HTML fallback is never saved as a PDF
    const headerSlice = await blob.slice(0, 5).text();
    const isPdf =
      contentType.includes('application/pdf') || headerSlice === '%PDF-';

    if (!isPdf || blob.size === 0) {
      return { available: false, reason: 'invalid' };
    }

    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = PROFILE.resumeFileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);

    return { available: true };
  } catch {
    return { available: false, reason: 'error' };
  }
}
