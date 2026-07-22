import { WidgetData } from "../types";

export function getWidgetHtml(data: WidgetData, layout: string = "classic", theme: string = "royal", font: string = "segoe"): string {
  // We serialize the initial mock data to inject it into the script in case window.openai is missing in testing.
  const serializedFallbackData = JSON.stringify(data);

  let fontImport = "";
  let fontFamily = "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif";
  let fontHeading = "var(--font-family)";

  switch (font) {
    case "segoe":
      fontFamily = "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Aptos', 'Segoe UI Web (West European)', Roboto, sans-serif";
      fontHeading = fontFamily;
      break;
    case "aptos":
      fontFamily = "'Aptos', 'Segoe UI', -apple-system, sans-serif";
      fontHeading = fontFamily;
      break;
    case "sf-pro":
      fontFamily = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif";
      fontHeading = fontFamily;
      break;
    case "georgia":
      fontFamily = "Georgia, 'Times New Roman', Times, serif";
      fontHeading = fontFamily;
      break;
    case "trebuchet":
      fontFamily = "'Trebuchet MS', 'Lucida Sans Unicode', Arial, sans-serif";
      fontHeading = fontFamily;
      break;
    case "consolas":
      fontFamily = "Consolas, 'Courier New', Courier, monospace";
      fontHeading = fontFamily;
      break;
    case "inter":
      fontImport = "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');";
      fontFamily = "'Inter', 'Segoe UI', sans-serif";
      fontHeading = fontFamily;
      break;
    case "outfit":
      fontImport = "@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap');";
      fontFamily = "'Outfit', 'Segoe UI', sans-serif";
      fontHeading = fontFamily;
      break;
    case "editorial":
      fontImport = "@import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400..700;1,400..700&family=Inter:wght@400;500;600;700&display=swap');";
      fontFamily = "'Inter', 'Segoe UI', sans-serif";
      fontHeading = "'Lora', Georgia, serif";
      break;
    case "executive-playfair":
      fontImport = "@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@400;500;600;700&display=swap');";
      fontFamily = "'Inter', 'Segoe UI', sans-serif";
      fontHeading = "'Playfair Display', Georgia, serif";
      break;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.title || 'Learning Recommendations'}</title>
  <style>
    ${fontImport}

    /* ==========================================================================
       NatWest Colleague Learning Assistant - Widget Stylesheet (M365 Compliant)
       ========================================================================= */
    :root {
      /* Dynamic Theme Variables */
      ${theme === 'royal' ? `
      --nw-regal-purple: #3C1053;
      --nw-champion-purple: #5A287D;
      --nw-bright-purple: #5E10B1;
      --nw-secondary-purple: #8B3FB2;
      --nw-black: #000000;
      --nw-heading-grey: #333333;
      --nw-body-grey: #646068;
      --nw-light-grey: #CCCFD0;
      --nw-ground-grey: #F2F2F8;
      --nw-white: #FFFFFF;
      --nw-card-title: #3C1053;
      ` : ''}

      ${theme === 'cyber-teal' ? `
      --nw-regal-purple: #0B111E;
      --nw-champion-purple: #1E293B;
      --nw-bright-purple: #0EA5E9;
      --nw-secondary-purple: #0D9488;
      --nw-black: #020617;
      --nw-heading-grey: #0F172A;
      --nw-body-grey: #475569;
      --nw-light-grey: #E2E8F0;
      --nw-ground-grey: #F8FAFC;
      --nw-white: #FFFFFF;
      --nw-card-title: #0F172A;
      --header-dot-color: #00FFCC;
      ` : ''}

      ${theme === 'dark-slate' ? `
      --nw-regal-purple: #1E1B4B;
      --nw-champion-purple: #312E81;
      --nw-bright-purple: #818CF8;
      --nw-secondary-purple: #A5B4FC;
      --nw-black: #020617;
      --nw-heading-grey: #F8FAFC;
      --nw-body-grey: #94A3B8;
      --nw-light-grey: #334155;
      --nw-ground-grey: #0B0F19;
      --nw-white: #1E293B;
      --nw-card-title: #F1F5F9;
      --header-dot-color: #818CF8;
      ` : ''}

      ${theme === 'warm-amber' ? `
      --nw-regal-purple: #2E0854;
      --nw-champion-purple: #4A154B;
      --nw-bright-purple: #D97706;
      --nw-secondary-purple: #B45309;
      --nw-black: #1C1917;
      --nw-heading-grey: #1C1917;
      --nw-body-grey: #57534E;
      --nw-light-grey: #E7E5E4;
      --nw-ground-grey: #F5F5F4;
      --nw-white: #FFFFFF;
      --nw-card-title: #2E0854;
      --header-dot-color: #F59E0B;
      ` : ''}
      
      --bg-app: var(--nw-ground-grey);
      --font-family: ${fontFamily};
      --font-heading: ${fontHeading};
      --transition-speed: 0.2s;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: var(--font-family);
      background-color: var(--bg-app);
      color: var(--nw-body-grey);
      line-height: 1.5;
      padding: 12px;
      -webkit-font-smoothing: antialiased;
    }

    /* Scrollbar Styling */
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-track {
      background: rgba(0, 0, 0, 0.03);
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(90, 40, 125, 0.15);
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(90, 40, 125, 0.3);
    }

    /* Header Banner Styling */
    .widget-header {
      background: linear-gradient(135deg, var(--nw-regal-purple) 0%, var(--nw-champion-purple) 100%);
      border-radius: 12px 12px 4px 4px;
      padding: 20px 24px;
      color: var(--nw-white);
      position: relative;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(60, 16, 83, 0.1);
      margin-bottom: 12px;
    }

    /* Abstract background grid overlay in pure CSS */
    .widget-header::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: 
        radial-gradient(circle at 20% 30%, rgba(139, 63, 178, 0.15) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(94, 16, 177, 0.15) 0%, transparent 50%);
      pointer-events: none;
    }

    .header-category {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.85);
      margin-bottom: 4px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .header-category-dot {
      width: 6px;
      height: 6px;
      background-color: #00FFCC;
      border-radius: 50%;
      box-shadow: 0 0 8px #00FFCC;
    }

    .header-title {
      font-family: var(--font-heading);
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.3px;
      margin-bottom: 2px;
      color: var(--nw-white);
    }

    .header-subtitle {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.75);
      font-weight: 400;
    }

    /* Results Counter & Search */
    .widget-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 4px 8px;
      margin-bottom: 12px;
    }

    .results-count {
      font-size: 11px;
      font-weight: 600;
      color: var(--nw-heading-grey);
      background-color: rgba(90, 40, 125, 0.08);
      padding: 3px 8px;
      border-radius: 12px;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    /* Learning Cards Container */
    .cards-container {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    /* Elegant Learning Card */
    .learning-card {
      background-color: var(--nw-white);
      border-radius: 10px;
      border: 1px solid rgba(204, 207, 208, 0.4);
      padding: 16px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.015);
      transition: transform var(--transition-speed), box-shadow var(--transition-speed), border-color var(--transition-speed);
      position: relative;
    }

    .learning-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(90, 40, 125, 0.05);
      border-color: rgba(90, 40, 125, 0.25);
    }

    /* Top Row metadata */
    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      flex-wrap: wrap;
      gap: 8px;
    }

    .card-badges {
      display: flex;
      gap: 6px;
      align-items: center;
    }

    /* Dynamic Category Badges */
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 11px;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: 6px;
      text-transform: capitalize;
    }

    /* Dynamic Colors based on Category types */
    .badge-course {
      background-color: rgba(139, 63, 178, 0.09);
      color: var(--nw-secondary-purple);
    }

    .badge-channel {
      background-color: rgba(90, 40, 125, 0.08);
      color: var(--nw-champion-purple);
    }

    .badge-linked {
      background-color: rgba(60, 16, 83, 0.06);
      color: var(--nw-regal-purple);
    }

    .badge-video {
      background-color: rgba(220, 53, 69, 0.08);
      color: #DC3545;
    }

    .badge-article {
      background-color: rgba(40, 167, 69, 0.08);
      color: #28A745;
    }

    .badge-default {
      background-color: rgba(100, 96, 104, 0.08);
      color: var(--nw-body-grey);
    }

    .card-provider {
      font-size: 11px;
      color: var(--nw-body-grey);
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    /* Title & Description */
    .card-title {
      font-family: var(--font-heading);
      font-size: 15px;
      font-weight: 700;
      color: var(--nw-card-title, var(--nw-regal-purple));
      margin-bottom: 6px;
      line-height: 1.35;
      letter-spacing: -0.1px;
    }

    .card-description {
      font-size: 13px;
      color: var(--nw-body-grey);
      line-height: 1.5;
      margin-bottom: 14px;
    }

    /* Action Buttons Row */
    .card-actions {
      display: flex;
      gap: 8px;
      align-items: center;
      flex-wrap: wrap;
      border-top: 1px solid rgba(204, 207, 208, 0.25);
      padding-top: 12px;
    }

    /* Button Base styling */
    .btn {
      font-family: var(--font-family);
      font-size: 12px;
      font-weight: 600;
      padding: 7px 12px;
      border-radius: 8px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      transition: all var(--transition-speed);
      border: 1px solid transparent;
      user-select: none;
    }

    /* Primary Action: Open */
    .btn-primary {
      background: linear-gradient(135deg, var(--nw-regal-purple) 0%, var(--nw-champion-purple) 100%);
      color: var(--nw-white);
      box-shadow: 0 2px 4px rgba(60, 16, 83, 0.15);
    }

    .btn-primary:hover {
      background: var(--nw-bright-purple);
      box-shadow: 0 4px 8px rgba(94, 16, 177, 0.2);
      transform: translateY(-0.5px);
    }

    .btn-primary:active {
      transform: translateY(0);
    }

    /* Secondary low-profile outline button */
    .btn-secondary {
      background-color: var(--nw-white);
      color: var(--nw-champion-purple);
      border-color: rgba(90, 40, 125, 0.2);
    }

    .btn-secondary:hover {
      background-color: rgba(90, 40, 125, 0.04);
      border-color: var(--nw-champion-purple);
      color: var(--nw-regal-purple);
    }

    .btn-secondary:active {
      background-color: rgba(90, 40, 125, 0.08);
    }

    /* Success / Check State Button */
    .btn-success {
      background-color: rgba(40, 167, 69, 0.08);
      color: #28A745;
      border-color: rgba(40, 167, 69, 0.2);
      cursor: default;
    }

    /* Interactive Expandable Pathway Container */
    .pathway-container {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease-index;
      opacity: 0;
      margin-top: 0;
      background-color: var(--nw-ground-grey);
      border-radius: 8px;
    }

    .pathway-container.expanded {
      max-height: 500px;
      opacity: 1;
      margin-top: 12px;
      padding: 14px;
      border: 1px solid rgba(204, 207, 208, 0.3);
    }

    .pathway-header {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--nw-champion-purple);
      letter-spacing: 0.8px;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    /* Timeline Steps */
    .timeline {
      display: flex;
      flex-direction: column;
      gap: 12px;
      position: relative;
      padding-left: 14px;
    }

    .timeline::before {
      content: '';
      position: absolute;
      top: 4px;
      bottom: 4px;
      left: 3px;
      width: 2px;
      background-color: var(--nw-light-grey);
    }

    .timeline-step {
      position: relative;
    }

    .timeline-step::before {
      content: '';
      position: absolute;
      left: -14px;
      top: 4px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--nw-secondary-purple);
      border: 2px solid var(--nw-white);
      box-shadow: 0 0 0 2px var(--nw-light-grey);
    }

    .timeline-step-title {
      font-size: 12px;
      font-weight: 600;
      color: var(--nw-heading-grey);
      display: flex;
      justify-content: space-between;
      gap: 8px;
    }

    .timeline-step-duration {
      font-size: 10px;
      color: var(--nw-body-grey);
      font-family: monospace;
      background: rgba(0, 0, 0, 0.04);
      padding: 1px 4px;
      border-radius: 4px;
    }

    .timeline-step-desc {
      font-size: 11px;
      color: var(--nw-body-grey);
      margin-top: 2px;
    }

    /* Feedback Overlay */
    .feedback-toast {
      position: fixed;
      bottom: 16px;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background-color: var(--nw-regal-purple);
      color: var(--nw-white);
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      box-shadow: 0 4px 12px rgba(60, 16, 83, 0.2);
      z-index: 1000;
      transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .feedback-toast.show {
      transform: translateX(-50%) translateY(0);
    }

    /* Empty state */
    .empty-state {
      text-align: center;
      padding: 40px 20px;
      background: var(--nw-white);
      border-radius: 12px;
      border: 1px dashed var(--nw-light-grey);
    }

    .empty-title {
      font-family: var(--font-heading);
      font-size: 16px;
      font-weight: 700;
      color: var(--nw-regal-purple);
      margin-bottom: 4px;
    }

    .empty-text {
      font-size: 12px;
      color: var(--nw-body-grey);
    }

    /* ==========================================================================
       Layout Specific Overrides
       ========================================================================== */
    ${layout === 'compact' ? `
    body {
      padding: 6px;
    }
    .widget-header {
      padding: 12px 16px;
      margin-bottom: 8px;
    }
    .header-title {
      font-size: 16px;
    }
    .header-subtitle {
      font-size: 11px;
    }
    .widget-meta {
      margin-bottom: 6px;
      padding: 2px 4px;
    }
    .learning-card {
      padding: 10px 14px;
    }
    .card-title {
      font-size: 13.5px;
      margin-bottom: 4px;
    }
    .card-description {
      font-size: 11.5px;
      margin-bottom: 10px;
    }
    .card-actions {
      padding-top: 8px;
      gap: 6px;
    }
    .btn {
      font-size: 11px;
      padding: 5px 10px;
    }
    ` : ''}

    ${layout === 'grid' ? `
    @media (min-width: 480px) {
      .cards-container {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 12px;
      }
      .learning-card {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        height: 100%;
        margin-bottom: 0;
      }
      .card-description {
        flex-grow: 1;
      }
    }
    ` : ''}

    ${layout === 'accent-left' ? `
    .learning-card {
      border: none;
      border-left: 4px solid var(--nw-champion-purple);
      border-radius: 4px;
      box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    }
    .learning-card.card-cat-course { border-left-color: var(--nw-secondary-purple); }
    .learning-card.card-cat-channel { border-left-color: var(--nw-champion-purple); }
    .learning-card.card-cat-linked-content,
    .learning-card.card-cat-link,
    .learning-card.card-cat-linked { border-left-color: var(--nw-regal-purple); }
    .learning-card.card-cat-video { border-left-color: #DC3545; }
    .learning-card.card-cat-article { border-left-color: #28A745; }
    ` : ''}

    /* ==========================================================================
       Theme Specific Overrides
       ========================================================================== */
    ${theme === 'cyber-teal' ? `
    .widget-header {
      background: linear-gradient(135deg, #0B111E 0%, #1E293B 100%);
      border-bottom: 2px solid var(--nw-bright-purple);
    }
    .header-category-dot {
      background-color: var(--nw-bright-purple);
      box-shadow: 0 0 8px var(--nw-bright-purple);
    }
    .btn-primary {
      background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
      border-color: var(--nw-bright-purple);
      color: #00F5D4;
    }
    .btn-primary:hover {
      background: var(--nw-bright-purple);
      color: #0F172A;
    }
    ` : ''}

    ${theme === 'dark-slate' ? `
    body {
      color: #94A3B8;
    }
    .widget-header {
      background: linear-gradient(135deg, #111827 0%, #1E293B 100%);
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    .header-category-dot {
      background-color: #818CF8;
      box-shadow: 0 0 8px #818CF8;
    }
    .results-count {
      color: #E2E8F0;
      background-color: rgba(255, 255, 255, 0.05);
    }
    .badge-default {
      background-color: rgba(255, 255, 255, 0.08);
      color: #CBD5E1;
    }
    .badge-linked {
      background-color: rgba(165, 180, 252, 0.12);
      color: #A5B4FC;
    }
    .badge-course {
      background-color: rgba(168, 85, 247, 0.15);
      color: #D8B4FE;
    }
    .badge-channel {
      background-color: rgba(99, 102, 241, 0.15);
      color: #C7D2FE;
    }
    .learning-card {
      border-color: rgba(255, 255, 255, 0.08);
    }
    .btn-secondary {
      background-color: #1E293B;
      color: #94A3B8;
      border-color: rgba(255, 255, 255, 0.08);
    }
    .btn-secondary:hover {
      background-color: rgba(255, 255, 255, 0.05);
      border-color: #A5B4FC;
      color: #F8FAFC;
    }
    .pathway-container {
      background-color: #0F172A;
      border-color: rgba(255, 255, 255, 0.05);
    }
    .timeline-step::before {
      background-color: var(--nw-bright-purple);
      border-color: var(--nw-white);
      box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.1);
    }
    .timeline-step-duration {
      background-color: rgba(255, 255, 255, 0.05);
      color: #CBD5E1;
    }
    .timeline::before {
      background-color: rgba(255, 255, 255, 0.1);
    }
    .empty-state {
      background: #1E293B;
      border-color: rgba(255, 255, 255, 0.1);
    }
    .empty-title {
      color: #F8FAFC;
    }
    ` : ''}

    ${theme === 'warm-amber' ? `
    .widget-header {
      background: linear-gradient(135deg, #2E0854 0%, #4A154B 100%);
    }
    .header-category-dot {
      background-color: #F59E0B;
      box-shadow: 0 0 8px #F59E0B;
    }
    .btn-primary {
      background: linear-gradient(135deg, #2E0854 0%, #4A154B 100%);
      color: #FFFFFF;
    }
    .btn-primary:hover {
      background: #D97706;
    }
    .btn-secondary {
      color: #2E0854;
      border-color: rgba(46, 8, 84, 0.2);
    }
    .btn-secondary:hover {
      background-color: rgba(46, 8, 84, 0.04);
      border-color: #2E0854;
    }
    ` : ''}
  </style>
</head>
<body>

  <!-- Dynamic Widget Header Banner -->
  <div class="widget-header" id="widget-header">
    <div class="header-category">
      <span class="header-category-dot"></span>
      <span id="widget-category-label">${data.category || 'DATA & ANALYTICS'}</span>
    </div>
    <div class="header-title" id="widget-title-label">${data.title || 'Learning Recommendations'}</div>
    <div class="header-subtitle" id="widget-subtitle-label">${data.subtitle || 'NatWest CLA Knowledge Assistant'}</div>
  </div>

  <!-- Meta Header -->
  <div class="widget-meta">
    <div class="results-count">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
        <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
      </svg>
      <span id="results-count-text">0 items loaded</span>
    </div>
  </div>

  <!-- Cards List Container -->
  <div class="cards-container" id="cards-list">
    <!-- Will be populated dynamically via JavaScript -->
  </div>

  <!-- Toast Notification -->
  <div class="feedback-toast" id="toast">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
    <span id="toast-message">Action processed</span>
  </div>

  <script>
    // Safe reference to M365 Copilot Host SDK or Fallback
    const openaiSDK = {
      openExternal: (url) => {
        if (window.openai && typeof window.openai.openExternal === "function") {
          window.openai.openExternal(url);
        } else {
          window.open(url, '_blank');
        }
        logSDKCall('openExternal', url);
      },
      sendFollowUpMessage: (text) => {
        if (window.openai && typeof window.openai.sendFollowUpMessage === "function") {
          window.openai.sendFollowUpMessage(text);
        } else {
          console.log("[MOCK SDK] sendFollowUpMessage called with: " + text);
        }
        logSDKCall('sendFollowUpMessage', text);
      }
    };

    // Keep track of parent listener for simulator logging
    function logSDKCall(method, data) {
      // Dispatches custom event to notify the parent simulator window
      const event = new CustomEvent('openai-sdk-call', {
        detail: { method, data }
      });
      window.dispatchEvent(event);
      
      // PostMessage to parent in case of strict iframe sandboxing
      if (window.parent) {
        window.parent.postMessage({ type: 'openai-sdk-call', method, data }, '*');
      }
    }

    // Displays dynamic toast feedback
    function showToast(message) {
      const toast = document.getElementById('toast');
      const toastMsg = document.getElementById('toast-message');
      toastMsg.textContent = message;
      toast.classList.add('show');
      
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3000);
    }

    // Toggle Pathway Expandable Segment
    function togglePathway(id, courseTitle) {
      const pathwayContainer = document.getElementById('pathway-' + id);
      const pathwayBtn = document.getElementById('btn-pathway-' + id);
      
      const isExpanded = pathwayContainer.classList.contains('expanded');
      
      // Close all other pathways for a tidy layout
      document.querySelectorAll('.pathway-container').forEach(el => {
        if (el.id !== 'pathway-' + id) {
          el.classList.remove('expanded');
        }
      });
      document.querySelectorAll('.btn-pathway').forEach(btn => {
        if (btn.id !== 'btn-pathway-' + id) {
          btn.innerHTML = \`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="12 8 8 12 12 16 12 8"/></svg>Pathway\`;
        }
      });

      if (!isExpanded) {
        pathwayContainer.classList.add('expanded');
        pathwayBtn.innerHTML = \`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="8 12 12 16 16 12"/></svg>Close Pathway\`;
        showToast('Generated learning pathway for ' + courseTitle);
        
        // Notify Copilot about action (optional)
        openaiSDK.sendFollowUpMessage('Help me with a detailed pathway for: ' + courseTitle);
      } else {
        pathwayContainer.classList.remove('expanded');
        pathwayBtn.innerHTML = \`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="12 8 8 12 12 16 12 8"/></svg>Pathway\`;
      }
    }

    // Action: Schedule course
    function scheduleCourse(id, courseTitle) {
      const btn = document.getElementById('btn-schedule-' + id);
      if (btn.classList.contains('btn-success')) return; // Already scheduled

      btn.className = 'btn btn-success';
      btn.innerHTML = \`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>Scheduled\`;
      
      showToast('Calendar invite created for: ' + courseTitle);
      
      // Notify Copilot about action to help setup outlook invite
      openaiSDK.sendFollowUpMessage('Schedule a 45-minute calendar invite for this week to study: ' + courseTitle);
    }

    // Action: Search similar
    function requestSimilar(courseTitle) {
      showToast('Searching similar topics...');
      openaiSDK.sendFollowUpMessage('Find more content similar to: ' + courseTitle);
    }

    // Render badges with icons
    function getCategoryBadge(category) {
      const lower = (category || '').toLowerCase();
      let badgeClass = 'badge-default';
      let iconSvg = '';

      if (lower.includes('course')) {
        badgeClass = 'badge-course';
        iconSvg = \`<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20M4 19.5V3.5A2.5 2.5 0 0 1 6.5 1h13.5v16H6.5"/></svg>\`;
      } else if (lower.includes('channel')) {
        badgeClass = 'badge-channel';
        iconSvg = \`<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>\`;
      } else if (lower.includes('link') || lower.includes('content') || lower.includes('linked')) {
        badgeClass = 'badge-linked';
        iconSvg = \`<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>\`;
      } else if (lower.includes('video')) {
        badgeClass = 'badge-video';
        iconSvg = \`<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>\`;
      } else if (lower.includes('article')) {
        badgeClass = 'badge-article';
        iconSvg = \`<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>\`;
      }

      return \`<span class="badge \${badgeClass}">\${iconSvg}\${category}</span>\`;
    }

    // Default Pathway steps if none provided in JSON
    function getDefaultPathwaySteps(title) {
      return [
        { title: "Core Fundamentals & Setup", duration: "15m", description: "Learn key architectural terms and configure initial access privileges." },
        { title: "In-depth Concept Scenarios", duration: "20m", description: "Deep dive into structural templates and enterprise best practices." },
        { title: "Hands-on Practical Challenge", duration: "15m", description: "Apply knowledge to deploy a sample resource under NatWest governance." }
      ];
    }

    // Primary Render Function
    function renderWidget(toolOutput) {
      const listContainer = document.getElementById('cards-list');
      
      // Resolve data: Use window.openai.toolOutput, passed argument, or fallback mock
      const data = toolOutput || (window.openai && window.openai.toolOutput) || ${serializedFallbackData};
      
      if (!data) {
        listContainer.innerHTML = \`
          <div class="empty-state">
            <div class="empty-title">Waiting for Copilot Data</div>
            <div class="empty-text">No learning recommendation results available.</div>
          </div>
        \`;
        document.getElementById('results-count-text').textContent = 'No items loaded';
        return;
      }

      // Update Header Text dynamically
      document.getElementById('widget-category-label').textContent = data.category || 'LEARNING RECOMMANDATIONS';
      document.getElementById('widget-title-label').textContent = data.title || 'Learning Recommendations';
      document.getElementById('widget-subtitle-label').textContent = data.subtitle || 'NatWest CLA Knowledge Assistant';

      const results = data.results || [];
      document.getElementById('results-count-text').textContent = results.length + ' ' + (results.length === 1 ? 'recommendation' : 'recommendations') + ' available';

      if (results.length === 0) {
        listContainer.innerHTML = \`
          <div class="empty-state">
            <div class="empty-title">No Recommendations Found</div>
            <div class="empty-text">Try rephrasing your search or looking up other skills.</div>
          </div>
        \`;
        return;
      }

      // Render Cards
      let cardsHtml = '';
      results.forEach((item, index) => {
        const id = item.id || 'idx-' + index;
        const badgeHtml = getCategoryBadge(item.category);
        const steps = item.pathwaySteps || getDefaultPathwaySteps(item.title);
        const catClass = 'card-cat-' + (item.category || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
        
        cardsHtml += \`
          <div class="learning-card \${catClass}" id="card-\${id}">
            <div class="card-top">
              <div class="card-badges">
                \${badgeHtml}
                \${item.duration ? \`<span class="badge badge-default">\${item.duration}</span>\` : ''}
              </div>
              <div class="card-provider">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                \${item.provider || 'Percipio'}
              </div>
            </div>
            
            <div class="card-title">\${item.title}</div>
            <div class="card-description">\${item.description}</div>
            
            <div class="card-actions">
              <button class="btn btn-primary" onclick="openaiSDK.openExternal('\${item.url}')">
                Open
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </button>
              
              <button class="btn btn-secondary" id="btn-schedule-\${id}" onclick="scheduleCourse('\${id}', '\${item.title.replace(/'/g, "\\\\'")}')">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                Schedule
              </button>
              
              <button class="btn btn-secondary btn-pathway" id="btn-pathway-\${id}" onclick="togglePathway('\${id}', '\${item.title.replace(/'/g, "\\\\'")}')">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polygon points="12 8 8 12 12 16 12 8"/>
                </svg>
                Pathway
              </button>
              
              <button class="btn btn-secondary" onclick="requestSimilar('\${item.title.replace(/'/g, "\\\\'")}')">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
                Similar
              </button>
            </div>

            <!-- Pathway expansion area -->
            <div class="pathway-container" id="pathway-\${id}">
              <div class="pathway-header">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                Recommended Curriculum
              </div>
              <div class="timeline">
                \${steps.map(step => \`
                  <div class="timeline-step">
                    <div class="timeline-step-title">
                      \${step.title}
                      <span class="timeline-step-duration">\${step.duration}</span>
                    </div>
                    <div class="timeline-step-desc">\${step.description}</div>
                  </div>
                \`).join('')}
              </div>
            </div>
          </div>
        \`;
      });

      listContainer.innerHTML = cardsHtml;
    }

    // Bind event to render when window.openai.toolOutput changes
    window.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'update-tool-output') {
        renderWidget(e.data.data);
      }
    });

    // Handle standard initialization
    document.addEventListener("DOMContentLoaded", () => {
      // Look for data immediately
      const initialOutput = window.openai && window.openai.toolOutput 
        ? window.openai.toolOutput 
        : null;
      renderWidget(initialOutput);
    });
  </script>
</body>
</html>`;
}
