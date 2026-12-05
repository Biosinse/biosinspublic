import {breadcrumbs} from './ui.mjs';
export function analyticsPage(){return `<div class="container analytics-shell" data-learning-analytics>
${breadcrumbs([['My Preparation','/saved/'],['Analytics']])}
<header class="analytics-hero"><div><p class="analytics-eyebrow">PERSONAL LEARNING INSIGHTS</p><h1>Every attempt<br><em>teaches you something.</em></h1><p>Understand what you know, what needs revision, and how your practice is evolving.</p></div><div class="analytics-privacy"><span>Private · This device</span><p>Only your locally saved sessions are included. Cloud sync is not available yet.</p><a href="/saved/">Back to My Preparation →</a></div></header>
<div class="analytics-filters"><div><h2>Performance overview</h2><p>Filter by exam and time period.</p></div><label>Time period<select data-an-period><option value="all">All time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select></label><label>Practice area<select data-an-exam><option value="all">All practice areas</option></select></label></div>
<p class="analytics-status" data-an-status role="status">Reading locally saved practice records…</p>
<div class="analytics-metrics" data-an-metrics></div>
<div class="analytics-grid"><section class="analytics-panel"><h2>Question outcomes</h2><p>Across scored sessions, including unanswered questions.</p><div data-an-outcomes></div></section><section class="analytics-panel"><h2>Accuracy over time</h2><p>Correct answers ÷ attempted questions, by practice day.</p><div data-an-trend></div></section></div>
<section class="analytics-panel analytics-topics"><h2>Topic performance</h2><p>Find areas worth revisiting. Small samples are labelled; unattempted questions are not incorrect answers.</p><div data-an-topics></div></section>
<section class="analytics-panel"><h2>Practice history</h2><p>Review recent sessions and reopen the original practice tool.</p><div data-an-history></div></section>
<p class="analytics-footnote">Includes compatible sessions recorded by BioSins on this browser, up to the latest 150. Older results may remain in individual practice tools. No fabricated scores, predicted ranks or external tracking.</p>
</div>`;}
