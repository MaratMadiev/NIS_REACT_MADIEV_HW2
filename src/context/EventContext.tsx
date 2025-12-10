import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';


interface EventLogContextType {
    events: string[];
    addEvent: (event: string) => void;
    clearEvents: () => void;
}


const EventLogContext = createContext<EventLogContextType | undefined>(undefined);


export const EventLogProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [events, setEvents] = useState<string[]>([]);


    const addEvent = useCallback((event: string) => {
        const timestamp = new Date().toLocaleTimeString();
        setEvents(prev => [`[${timestamp}] ${event}`, ...prev].slice(0, 50));
    }, []);

    const clearEvents = useCallback(() => {
        setEvents([]);
    }, []);

    return (
        <EventLogContext.Provider value={{ events, addEvent, clearEvents }}>
            {children}
        </EventLogContext.Provider>
    );
};


export const useEventLogContext = () => {
    const context = useContext(EventLogContext);
    if (!context) {
        throw new Error('useEventLogContext must be used within EventLogProvider');
    }
    return context;
};