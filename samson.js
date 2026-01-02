let topics = [];

const completeList = ["Acceptance", "Escape", "Joy", "Revelation", "Accomplishment", "Excitement", "Kindness", "Righteousness", "Adulthood", "Exercise", "Knowledge", "Risk", "Adventure", "Expectations", "Laughter", "Romance", "Advice", "Failure", "Learning", "Sabotage", "Anger", "Liberty", "Sacrifice", "Argument", "Faith", "Listening", "Sadness", "Awe", "Faithfulness", "Longing", "Sanity", "Beauty", "Family", "Loss", "Secrets", "Begging", "Love", "Self-Care", "Belief", "Father", "Lust", "Self-Centeredness", "Betrayal", "Fatigue", "Lying", "Self-Discipline", "Blame", "Fear", "Martyrdom", "Selfishness", "Blindness", "Fighting", "Masculinity", "Service", "Boredom", "Focus", "Medication", "Bravery", "Foolishness", "Meditation", "Shame", "Busyness", "Forgetfulness", "Memory", "Sleep", "Certainty", "Forgiveness", "Mission", "Solitude", "Chaos", "Freedom", "Mistakes", "Spirit", "Clarity", "Friendship", "Moderation", "Stealing", "Communication", "Fulfillment", "Mother", "Strength", "Comparison", "Gambling", "Nature", "Stewardship", "Compassion", "Generosity", "Neediness", "Study", "Competition", "Gentleness", "Normality", "Superstition", "Compromise", "Goals", "Nourishment", "Surrender", "Confidentiality", "Goodness", "Obedience", "Suspicion", "Confrontation", "Gratitude", "Patience", "Teamwork", "Confusion", "Greed", "Peace", "Temptation", "Contentment", "Grief", "Perfection", "Tenderness", "Control", "Growith", "Persistence", "Tolerance", "Counsel", "Gullibility", "Politeness", "Toughness", "Courage", "Happiness", "Power", "Transparency", "Covetousness", "Hatred", "Powerlessness", "Trust", "Creativity", "Health", "Productivity", "Truth", "Criticism", "Heroes", "Profit", "Unbelief", "Deceit", "Hoarding", "Promises", "Understanding", "Defeat", "Holiness", "Prayer", "Vagueness", "Defensiveness", "Honesty", "Pride", "Value", "Denial", "Hope", "Progress", "Victory", "Destructiveness", "Humility", "Quietness", "War", "Determination", "Hunger", "Quitting", "Waste", "Diet", "Identity", "Rage", "Weakness", "Disappointment", "Indulgence", "Reconciliation", "Willingness", "Disclosure", "Injuries", "Recreation", "Wisdom", "Dishonesty", "Insanity", "Regret", "Women", "Distraction", "Integrity", "Relapse", "Wonder", "Education", "Intimacy", "Relaxation", "Work", "Encouragement", "Intoxication", "Resentment", "Worry", "Enemies", "Intrigue", "Respect", "Worship", "Enlightenment", "Inventory", "Rest", "Wounds", "Envy", "Isolation", "Responsibility", "Youth"];
const topics2023 = ["Honesty", "Risk", "Self-Centeredness", "Advice", "Blame", "Unbelief", "Consequences", "Hope", "Distraction", "Tolerance", "Counsel", "Tenderness", "Masculinity", "Joy", "Transparency", "Rest", "Creativity", "Secrets", "Competition", "Memory", "Forgetfulness", "Knowledge", "Certainty", "Disclosure", "Making Amends", "Father", "Confession", "Worship", "Repentance", "Healing", "Progress", "Women", "Love", "Trustworthiness", "Integrity", "Resentment", "Toughness", "Self-Discipline", "Patience", "Willingness", "Pride", "Simple faith", "Generosity", "Compromise"];
const topics2024 = ["Surrender", "Confidentiality", "Goodness", "Obedience", "Suspicion", "Confrontation", "Gratitude", "Patience", "Teamwork", "Confusion", "Greed", "Peace", "Temptation", "Contentment", "Grief", "Perfection", "Tenderness", "Control", "Growth", "Persistence", "Tolerance", "Counsel", "Gullibility", "Politeness", "Courage", "Happiness", "Power", "Transparency", "Covetousness", "Hatred", "Powerlessness", "Trust", "Creativity", "Health", "Productivity", "Tru th", "Criticism", "Heroes", "Profit", "Unbelief", "Deceit", "Hoarding", "Promises", "Understanding", "Defeat", "Holiness", "Prayer", "Vagueness"];
const topics2025 = ["Defensiveness", "Honesty", "Pride", "Value", "Denial", "Hope", "Progress", "Victory", "Destructiveness", "Humility", "Quietness", "War", "Determination", "Hunger", "Quitting", "Waste", "Diet", "Identity", "Rage", "Weakness", "Disappointment", "Indulgence", "Reconciliation", "Willingness", "Disclosure", "Injuries", "Recreation", "Wisdom", "Dishonesty", "Insanity", "Regret", "Women", "Distraction", "Integrity", "Relapse", "Wonder", "Education", "Intimacy", "Relaxation", "Work", "Encouragement", "Intoxication", "Resentment", "Worry", "Enemies", "Intrigue", "Respect", "Worship", "Enlightenment", "Inventory", "Rest", "Wounds", "Envy", "Isolation", "Responsibility", "Youth"];
const topics2026 = ["Escape", "Expectations", "Legacy", "Perseverance", "Forgiveness", "Loneliness", "Affection", "Boundaries", "Endurance", "Anxiety", "Stewardship", "Companionship", "Grace", "Failure", "Mentorship", "Influence", "Presence", "Perspective", "Faithfulness", "Security", "Sacrifice", "Vulnerability", "Clarity", "Laughter", "Relevance", "Finishing Well", "Simplicity", "Acceptance", "Suffering", "Freedom", "Reflection", "Strength", "Compassion", "Purpose", "Detachment", "Hopefulness", "Inheritance", "Community", "Kindness", "Self-deception", "Discernment", "Aging", "Adventure", "Remembrance", "Presence", "Anticipation", "Fidelity", "Perspective"];

topics = topics2026.filter(topic => !topics2025.includes(topic));

const venues = ["Jackson", "Albright", "Alford", "Hoffman", "Avis"];

function isHoliday(date) {
    const year = date.getFullYear();
    const christmas = new Date(year, 11, 25); // December 25
    const newYearsDay = new Date(year, 0, 1); // January 1
    const independenceDay = new Date(year, 6, 4); // July 4
    let laborDay = new Date(year, 8, 1); // September 1
    let memorialDay = new Date(year, 4, 26); // Last Monday of May

    // Adjust for Labor Day (first Monday in September)
    while (laborDay.getDay() !== 1) {
        laborDay.setDate(laborDay.getDate() + 1);
    }

    // Adjust for Memorial Day (last Monday in May)
    while (memorialDay.getDay() !== 1) {
        memorialDay.setDate(memorialDay.getDate() - 1);
    }

    // Check if the date is the same as one of the holidays or the day after
    const holidays = [christmas, newYearsDay, independenceDay, laborDay, memorialDay];
    return holidays.some(holiday => {
        const dayAfterHoliday = new Date(holiday);
        dayAfterHoliday.setDate(dayAfterHoliday.getDate() + 1);
        return date.getTime() === holiday.getTime() || date.getTime() === dayAfterHoliday.getTime();
    });
}

function isEndOfYearHoliday(date) {
    const year = date.getFullYear();
    const lastMonday = getLastMondayOfYear(year);
    const secondLastMonday = new Date(lastMonday);
    secondLastMonday.setDate(secondLastMonday.getDate() - 7);

    return date.getTime() === lastMonday.getTime() || date.getTime() === secondLastMonday.getTime();
}

function getLastMondayOfYear(year) {
    const lastDay = new Date(year, 11, 31); // December 31
    let lastMonday = new Date(lastDay);

    while (lastMonday.getDay() !== 1) { // 1 is Monday
        lastMonday.setDate(lastMonday.getDate() - 1);
    }

    return lastMonday;
}

function generateSchedule(year) {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year + 1, 0, 1);
    let currentDate = new Date(startDate);
    let topicIndex = 0, venueIndex = 0;

    // Find the first Monday of the year
    while (currentDate.getDay() !== 1) {
        currentDate.setDate(currentDate.getDate() + 1);
    }

    let scheduleHTML = '<table class="table table-striped"><thead><tr><th>Date</th><th>Topic</th><th>Venue</th></tr></thead><tbody>';

    while (currentDate < endDate) {
        let formattedDate = currentDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }).replace(', ' + year, '');
        let topic, venue;

        if (isHoliday(currentDate) || isEndOfYearHoliday(currentDate)) {
            topic = 'N/A';
            venue = 'HOLIDAY';
            scheduleHTML += `<tr class="table-warning"><td>${formattedDate}</td><td>${topic}</td><td>${venue}</td></tr>`;
        } else {
            topic = topics[topicIndex];
            venue = venues[venueIndex];
            scheduleHTML += `<tr><td>${formattedDate}</td><td>${topic}</td><td>${venue}</td></tr>`;
            topicIndex = (topicIndex + 1) % topics.length;
            venueIndex = (venueIndex + 1) % venues.length;
        }

        currentDate.setDate(currentDate.getDate() + 7);
    }

    scheduleHTML += '</tbody></table>';
    return scheduleHTML;
}

function downloadPDF() {
    const element = document.querySelector('.container');
    const btn = document.getElementById('pdf-btn');
    btn.classList.add('d-none');

    // Use a moderate scale for better resolution without inflating file size
    html2canvas(element, { scale: 2 }).then(canvas => {
        const imgWidth = 8.5; // PDF width in inches (A4 or Letter size)
        const imgHeight = (canvas.height / canvas.width) * imgWidth;

        const pdf = new jspdf.jsPDF({
            orientation: 'portrait',
            unit: 'in',
            format: [imgWidth, imgHeight],
        });

        // Compress image as JPEG with moderate quality
        const imgData = canvas.toDataURL('image/jpeg', 0.75); // 0.75 = 75% quality
        pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);

        pdf.save('schedule.pdf');
        btn.classList.remove('d-none');
    });
}


// Insert the schedule into the HTML container
document.getElementById('schedule').innerHTML = generateSchedule(2026);

document.getElementById('pdf-btn').addEventListener('click', ()=>{
  downloadPDF();
})