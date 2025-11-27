export const CURRENT_USER = {
    name: 'Jakob Williams',
    role: 'Designer',
    avatar: 'https://picsum.photos/id/64/100/100'
};

export const UPCOMING_TASKS = [
    {
        id: '1',
        title: 'Client Feedback Revisions',
        timeRange: '08:30 am - 12:20 am',
        description: 'Address client feedback from the latest design review. Notify the project team members after completion.',
        progress: 90,
        color: 'green',
        teamAvatars: ['https://picsum.photos/id/1027/50/50', 'https://picsum.photos/id/1005/50/50', 'https://picsum.photos/id/338/50/50'],
        comments: 2,
        attachments: 2
    },
    {
        id: '2',
        title: 'Design Mood Board',
        timeRange: '01:00 pm - 03:30 pm',
        description: 'Create a mood board for the upcoming project.',
        progress: 50,
        color: 'purple',
        teamAvatars: ['https://picsum.photos/id/237/50/50'],
        comments: 0,
        attachments: 1
    },
    {
        id: '3',
        title: 'UI Tweaks',
        timeRange: '04:00 pm',
        description: 'Make small changes to the UI. And provide screenshots to the software developers',
        progress: 30,
        color: 'orange',
        teamAvatars: ['https://picsum.photos/id/55/50/50', 'https://picsum.photos/id/34/50/50'],
        comments: 0,
        attachments: 1
    }
];

export const SCHEDULED_MEETINGS = [
    {
        id: '1',
        title: 'Project team meeting',
        time: '09:00 am - 09:30 am',
        duration: '30 Min',
        avatars: ['https://picsum.photos/id/44/50/50', 'https://picsum.photos/id/55/50/50', 'https://picsum.photos/id/66/50/50'],
        extraParticipants: 7
    },
    {
        id: '2',
        title: 'Meeting with the client',
        time: '08:30 am - 07:00 pm',
        duration: '30 Min',
        avatars: ['https://picsum.photos/id/77/50/50', 'https://picsum.photos/id/88/50/50'],
        extraParticipants: 2
    }
];

export const PERFORMANCE_DATA = [
    { month: 'May', completed: 30, inProgress: 45 },
    { month: 'Jun', completed: 45, inProgress: 55 },
    { month: 'Jul', completed: 60, inProgress: 80 },
    { month: 'Aug', completed: 35, inProgress: 45 },
    { month: 'Sep', completed: 50, inProgress: 65 },
    { month: 'Oct', completed: 40, inProgress: 35 }
];

export const NEWS_ITEMS = [
    {
        id: '1',
        title: 'KWC is now officially live!',
        date: 'Published on 11-27 10:10',
        image: 'https://picsum.photos/id/180/400/200',
        isHero: true
    },
    {
        id: '2',
        title: 'Enterprise Comprehensive Training',
        date: 'Published on 11-11 10:10',
        image: 'https://picsum.photos/id/3/100/100'
    },
    {
        id: '3',
        title: 'Understanding Environmental Impact',
        date: 'Published on 11-08 12:10',
        image: 'https://picsum.photos/id/28/100/100'
    }
];