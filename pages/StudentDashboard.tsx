import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import Card from '../components/Card';

const IconBriefcase = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const IconUsers = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
const IconCalendar = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;

const QuickLinkCard: React.FC<{ title: string; description: string; link: string; icon: React.ReactNode }> = ({ title, description, link, icon }) => (
    <Link to={link}>
        <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-transform duration-200">
            <div className="flex items-center mb-3">
                <div className="p-3 rounded-full bg-brand-light text-brand-primary mr-4">
                    {icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800">{title}</h3>
            </div>
            <p className="text-gray-600">{description}</p>
        </Card>
    </Link>
);

const StudentDashboard: React.FC = () => {
    const { user } = useAuth();
    const { events, posts, getUserById } = useData();

    if (!user) {
        return null;
    }
  
    const latestEvent = events[0];
    const latestJobPost = posts.find(p => p.isJobPost);
    const postAuthor = latestJobPost ? getUserById(latestJobPost.authorId) : null;

    return (
        <div className="max-w-7xl mx-auto">
            <header className="mb-8">
                <h1 className="text-4xl font-bold text-gray-800">👋 Welcome, {user.name}!</h1>
                <p className="text-xl text-gray-500 mt-2">Your journey to a successful career starts here.</p>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <QuickLinkCard 
                    title="Find a Mentor" 
                    description="Connect with experienced alumni for guidance." 
                    link="/mentorship" 
                    icon={<IconUsers />}
                />
                <QuickLinkCard 
                    title="Job Opportunities" 
                    description="Explore internships and full-time roles from our network." 
                    link="/forums" 
                    icon={<IconBriefcase />}
                />
                <QuickLinkCard 
                    title="Upcoming Events" 
                    description="Join workshops, webinars, and networking sessions." 
                    link="/events" 
                    icon={<IconCalendar />}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {latestEvent && (
                    <Card>
                        <h2 className="text-xl font-semibold text-gray-700 mb-4">Next Up: Event</h2>
                        <div className="border-t pt-4">
                            <h3 className="font-bold text-lg text-brand-dark">{latestEvent.title}</h3>
                            <p className="text-sm text-gray-500">{new Date(latestEvent.date).toLocaleDateString()} at {latestEvent.time}</p>
                            <p className="mt-2 text-gray-600">{latestEvent.location}</p>
                            <Link to={`/events/${latestEvent.id}`} className="inline-block mt-4 bg-brand-accent text-brand-dark font-semibold px-4 py-2 rounded-md hover:opacity-90 transition-opacity">View Details</Link>
                        </div>
                    </Card>
                )}
                
                {latestJobPost && postAuthor && (
                    <Card>
                        <h2 className="text-xl font-semibold text-gray-700 mb-4">Latest Job Posting</h2>
                        <div className="border-t pt-4">
                            <div className="mb-2">
                                <h3 className="font-bold text-lg text-brand-dark">{latestJobPost.jobDetails?.title}</h3>
                                <p className="font-semibold">{latestJobPost.jobDetails?.company}</p>
                            </div>
                            <p className="text-gray-600 italic">"{latestJobPost.content}"</p>
                            <p className="text-xs text-gray-500 mt-2">Posted by {postAuthor.name}</p>
                            <Link to="/forums" className="inline-block mt-4 bg-gray-200 text-gray-800 font-semibold px-4 py-2 rounded-md hover:bg-gray-300 transition-colors">Apply Now</Link>
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default StudentDashboard;
