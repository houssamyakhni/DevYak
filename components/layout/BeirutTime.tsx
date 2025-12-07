"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

export default function BeirutTime() {
    const [time, setTime] = useState<string>("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const options: Intl.DateTimeFormatOptions = {
                timeZone: "Asia/Beirut",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
            };
            setTime(now.toLocaleTimeString("en-US", options));
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);

        return () => clearInterval(interval);
    }, []);

    if (!time) return null; // Prevent hydration mismatch

    return (
        <div className="flex items-center text-gray-400 text-sm mt-4">
            <Clock className="w-4 h-4 mr-2 text-brand-orange" />
            <span>Beirut Time: <span className="text-white font-medium">{time}</span></span>
        </div>
    );
}
