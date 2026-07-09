export const userSettings = {
    name: "Aarav Mehta",
    age: 34,
    occupation: "Product Manager",
    avatar: "https://ui-avatars.com/api/?name=Aarav+Mehta&background=4F6D7A&color=fff",
    healthScore: 82,
    status: "Good",
    notificationCount: 3,
};

export const weeklyData = [
    { day: 'Mon', sleep: 7.2, stress: 30, activity: 8500 },
    { day: 'Tue', sleep: 6.8, stress: 45, activity: 7200 },
    { day: 'Wed', sleep: 6.5, stress: 60, activity: 6800 },
    { day: 'Thu', sleep: 5.5, stress: 80, activity: 4500 },
    { day: 'Fri', sleep: 6.0, stress: 75, activity: 5000 },
    { day: 'Sat', sleep: 8.5, stress: 20, activity: 11000 },
    { day: 'Sun', sleep: 8.0, stress: 15, activity: 9500 },
];

export const familyMembers = [
    {
        id: 1,
        name: "Sunita Mehta",
        relation: "Mother",
        age: 68,
        status: "Needs Attention",
        score: 65,
        avatar: "https://ui-avatars.com/api/?name=Sunita+M&background=E07A5F&color=fff",
        issue: "Low activity last 3 days"
    },
    {
        id: 2,
        name: "Anil Mehta",
        relation: "Father",
        age: 71,
        status: "Good",
        score: 88,
        avatar: "https://ui-avatars.com/api/?name=Anil+M&background=6CA38B&color=fff",
        issue: null
    }
];

export const aiInsights = [
    {
        id: 1,
        type: "warning",
        title: "Cumulative Sleep Debt",
        description: "You've been averaging under 6.5 hours of sleep from Wed-Fri, correlating with a 50% spike in stress levels by Thursday."
    },
    {
        id: 2,
        type: "success",
        title: "Weekend Recovery",
        description: "Excellent bounce back on the weekend! Over 8 hours of sleep and high activity levels brought your resting heart rate back to your baseline."
    }
];
