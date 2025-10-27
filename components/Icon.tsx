import React from 'react';

interface IconProps {
    name: string;
    className?: string;
}

// Fix: Changed JSX.Element to React.ReactElement to resolve namespace issue.
const ICONS: Record<string, React.ReactElement> = {
    fire: <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0-1.472.047z" />,
    water: <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75v6.75m0 0-3-3m3 3 3-3m-8.25 6a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75z" />,
    leaf: <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 8.418a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 0 0 1.06 1.061l3-3a.75.75 0 0 0 0-1.061ZM13.5 1 6.5 8l6 6 7-7-6-6Z" />,
    metal: <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />,
    potion: <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c.25-.02.5-.034.75-.034 2.484 0 4.5 2.016 4.5 4.5s-2.016 4.5-4.5 4.5-4.5-2.016-4.5-4.5c0-.25.014-.499.034-.75L6 8.25m3.75-5.146V3.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 3.75v.433m.002.001.002.001.002.001L6 8.25m3.75 5.146 3.75-5.146" />,
    book: <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6-2.292m0 0V3.75m0 16.5" />,
    bag: <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.658-.463 1.243-1.117 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.117 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />,
    gem: <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 3.75 6 9l5.25 5.25.375.375a.375.375 0 0 0 .53 0l5.25-5.25-5.25-5.25-.375-.375a.375.375 0 0 0-.53 0Z" />,
    users: <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.75-5.126 9.094 9.094 0 0 0-3.75-5.126M18 18.72a9.094 9.094 0 0 1-3.75-5.126 9.094 9.094 0 0 1 3.75-5.126M18 18.72L12.75 15M12.75 15L18 18.72m0 0L23.25 15M12.75 15L6 18.72m6.75-3.72L6 12m6.75 3 6.75-3M6 12l6.75-3.72M6 12l6.75 3.72m0 0l6.75-3.72" />,
    cross: <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />,
};

const Icon: React.FC<IconProps> = ({ name, className = "h-6 w-6" }) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className={className}
        >
            {ICONS[name] || <path d="M0 0h24v24H0z" fill="none" />}
        </svg>
    );
};

export default Icon;
