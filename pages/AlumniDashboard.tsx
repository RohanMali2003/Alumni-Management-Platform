import React, { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import Card from '../components/Card';
import Modal from '../components/Modal';
import { User } from '../types';
import ChatWindow from '../components/ChatWindow';
import { Link } from 'react-router-dom';

// --- Icon Components ---
const IconHandshake = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>;
const IconCalendar = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const IconUsers = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
const IconHeart = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>;

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; subtext?: string; }> = ({ title, value, icon, subtext }) => (
    <Card>
        <div className="flex items-center">
            <div className="p-3 rounded-full bg-brand-light text-brand-primary mr-4">{icon}</div>
            <div>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
                <p className="text-gray-500 font-medium">{title}</p>
            </div>
        </div>
        {subtext && <p className="text-sm text-gray-500 mt-2 truncate">{subtext}</p>}
    </Card>
);

const QuickAction: React.FC<{ title: string; description: string; link: string; }> = ({ title, description, link }) => (
  <Link to={link} className="block p-4 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
    <h4 className="font-bold text-brand-dark">{title} &rarr;</h4>
    <p className="text-sm text-gray-600">{description}</p>
  </Link>
);


const AlumniDashboard: React.FC = () => {
  const { user } = useAuth();
  const { requests, meetings, updateRequestStatus, addMeeting, getUserById, users, events } = useData();
  
  const [chattingWith, setChattingWith] = useState<User | null>(null);
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
  const [newMeeting, setNewMeeting] = useState({ title: '', date: '', time: '', link: '', description: ''});

  const pendingRequests = useMemo(() => {
    return requests.filter(r => r.alumniId === user?.id && r.status === 'Pending');
  }, [requests, user]);

  const myMentees = useMemo(() => {
    const menteeIds = requests
      .filter(r => r.alumniId === user?.id && r.status === 'Accepted')
      .map(r => r.studentId);
    return menteeIds.map(id => getUserById(id)).filter((u): u is User => !!u);
  }, [requests, user, getUserById]);

  const upcomingEvent = useMemo(() => {
      const futureEvents = events.filter(e => new Date(e.date) >= new Date());
      return futureEvents.length > 0 ? futureEvents[0] : null;
  }, [events]);

  const suggestedConnections = useMemo(() => {
      if (!user) return [];
      return users.filter(u => 
          u.role === 'Alumni' && 
          u.id !== user.id && 
          u.profile.industry === user.profile.industry
      ).slice(0, 3);
  }, [users, user]);

  const handleRequest = (requestId: number, newStatus: 'Accepted' | 'Declined') => {
    updateRequestStatus(requestId, newStatus);
  };
  
  const handleCreateMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if(!user) return;
    addMeeting({
        mentorId: user.id,
        ...newMeeting
    });
    setIsMeetingModalOpen(false);
    setNewMeeting({ title: '', date: '', time: '', link: '', description: ''});
  }

  if (!user) return null;

  return (
    <>
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Welcome back, {user.name}!</h1>
          <p className="text-xl text-gray-500 mt-2">Batch of {user.profile.graduationYear}</p>
        </header>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Mentorship Requests" value={pendingRequests.length.toString()} icon={<IconHandshake />} subtext={pendingRequests.length > 0 ? 'Action required' : 'All caught up'} />
            <StatCard title="Upcoming Event" value={upcomingEvent ? new Date(upcomingEvent.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'None'} icon={<IconCalendar />} subtext={upcomingEvent?.title} />
            <StatCard title="Alumni Connected" value="12" icon={<IconUsers />} subtext="In your industry" />
            <StatCard title="Contribution Impact" value="₹10,000" icon={<IconHeart />} subtext="Donated this year" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
              <Card>
                  <h2 className="text-xl font-semibold text-gray-700 mb-4">Quick Actions</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <QuickAction title="Post a Job" description="Share opportunities at your company." link="/forums" />
                      <QuickAction title="Browse Directory" description="Find and connect with fellow alumni." link="/directory" />
                      <QuickAction title="View Events" description="See all upcoming reunions and webinars." link="/events" />
                      <QuickAction title="Donate Now" description="Support current students and initiatives." link="/fundraising" />
                  </div>
              </Card>
              <Card>
                  <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl font-semibold text-gray-700">Scheduled Group Meetings</h2>
                      <button onClick={() => setIsMeetingModalOpen(true)} className="bg-brand-accent text-brand-dark font-bold py-2 px-4 rounded-md hover:opacity-90">
                          Create Meeting
                      </button>
                  </div>
                 {meetings.filter(m => m.mentorId === user.id).length > 0 ? (
                    <ul className="space-y-4">
                        {meetings.filter(m => m.mentorId === user.id).map(m => (
                            <li key={m.id} className="p-3 bg-brand-light rounded-md border border-brand-secondary/20">
                                <h3 className="font-bold text-brand-dark">{m.title}</h3>
                                <p className="text-sm font-semibold">{new Date(m.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {m.time}</p>
                                <a href={m.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm font-medium">Meeting Link</a>
                            </li>
                        ))}
                    </ul>
                 ) : (
                    <p className="text-gray-500 text-center py-4">You have not scheduled any group meetings for your mentees.</p>
                 )}
              </Card>
          </div>

          {/* Right Sidebar Column */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Mentorship Requests</h2>
                {pendingRequests.length > 0 && <span className="bg-brand-accent text-brand-dark text-xs font-bold px-2 py-1 rounded-full">{pendingRequests.length} New</span>}
              </div>
              {pendingRequests.length > 0 ? (
                <ul className="space-y-4 max-h-60 overflow-y-auto">
                  {pendingRequests.map(req => {
                    const student = getUserById(req.studentId);
                    return (
                      <li key={req.id} className="p-3 bg-gray-50 rounded-md">
                        <p className="font-bold">{student?.name}</p>
                        <p className="text-sm text-gray-600 my-2 italic truncate">"{req.message}"</p>
                        <div className="flex justify-end space-x-2 mt-2">
                          <button onClick={() => handleRequest(req.id, 'Accepted')} className="px-3 py-1 text-xs font-semibold text-white bg-green-500 rounded-md hover:bg-green-600">Accept</button>
                          <button onClick={() => handleRequest(req.id, 'Declined')} className="px-3 py-1 text-xs font-semibold text-white bg-red-500 rounded-md hover:bg-red-600">Decline</button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : <p className="text-gray-500">No new mentorship requests.</p>}
            </Card>

            <Card>
                <h2 className="text-xl font-semibold text-gray-700 mb-4">My Mentees</h2>
                {myMentees.length > 0 ? (
                    <ul className="space-y-2">
                        {myMentees.map(mentee => (
                           <li key={mentee.id}>
                              <button onClick={() => setChattingWith(mentee)} className={`w-full text-left p-2 rounded flex items-center space-x-3 ${chattingWith?.id === mentee.id ? 'bg-brand-light' : 'hover:bg-gray-100'}`}>
                                  <img src={mentee.avatarUrl} alt={mentee.name} className="w-8 h-8 rounded-full" />
                                  <span className="font-medium text-brand-dark">{mentee.name}</span>
                              </button>
                           </li>
                      ))}
                  </ul>
              ) : <p className="text-gray-500">You currently have no mentees.</p>}
            </Card>
            
             <Card>
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Suggested Connections</h2>
                {suggestedConnections.length > 0 ? (
                    <ul className="space-y-3">
                        {suggestedConnections.map(c => (
                           <li key={c.id} className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                  <img src={c.avatarUrl} alt={c.name} className="w-10 h-10 rounded-full" />
                                  <div>
                                      <p className="font-semibold text-gray-800">{c.name}</p>
                                      <p className="text-xs text-gray-500">{c.profile.jobTitle}</p>
                                  </div>
                              </div>
                              <Link to={`/profile/${c.id}`} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full hover:bg-gray-300">View</Link>
                           </li>
                      ))}
                  </ul>
              ) : <p className="text-gray-500">No suggestions at this time.</p>}
            </Card>
          </div>
        </div>
      </div>
      <Modal isOpen={isMeetingModalOpen} onClose={() => setIsMeetingModalOpen(false)} title="Create Group Meeting">
          <form onSubmit={handleCreateMeeting} className="space-y-4">
                <input name="title" value={newMeeting.title} onChange={(e) => setNewMeeting({...newMeeting, title: e.target.value})} placeholder="Meeting Title" className="w-full border p-2 rounded" required />
                <div className="grid grid-cols-2 gap-4">
                    <input name="date" type="date" value={newMeeting.date} onChange={(e) => setNewMeeting({...newMeeting, date: e.target.value})} className="w-full border p-2 rounded" required min={new Date().toISOString().split("T")[0]}/>
                    <input name="time" type="time" value={newMeeting.time} onChange={(e) => setNewMeeting({...newMeeting, time: e.target.value})} className="w-full border p-2 rounded" required />
                </div>
                <input name="link" value={newMeeting.link} onChange={(e) => setNewMeeting({...newMeeting, link: e.target.value})} placeholder="Virtual Meeting Link" className="w-full border p-2 rounded" required />
                <textarea name="description" value={newMeeting.description} onChange={(e) => setNewMeeting({...newMeeting, description: e.target.value})} placeholder="Description/Agenda" className="w-full border p-2 rounded" rows={3} required></textarea>
                <div className="flex justify-end">
                    <button type="submit" className="bg-brand-primary text-white font-bold py-2 px-4 rounded hover:bg-brand-dark">Schedule Meeting</button>
                </div>
          </form>
      </Modal>
      {chattingWith && <ChatWindow chatWithUser={chattingWith} onClose={() => setChattingWith(null)} />}
    </>
  );
};

export default AlumniDashboard;
