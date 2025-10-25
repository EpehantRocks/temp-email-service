import MessageItem from "./MessageItem";

export default function Inbox({ emails, loading, onRefresh }) {
  return (
    <section className="max-w-4xl mx-auto mt-6 px-4 pb-8">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold">Messages</h2>
        <button 
          className="text-sm text-purple-600 hover:text-purple-700 underline" 
          onClick={onRefresh}
        >
          refresh
        </button>
      </div>
      <div className="rounded-xl border bg-white min-h-[300px] flex flex-col shadow-sm">
        {loading ? (
          <div className="flex-1 grid place-items-center py-16 text-gray-500">
            <div className="flex items-center gap-2">
              <div className="animate-spin h-5 w-5 border-2 border-gray-300 border-t-purple-600 rounded-full"></div>
              <span>Loading…</span>
            </div>
          </div>
        ) : emails.length === 0 ? (
          <div className="flex-1 grid place-items-center py-16 text-gray-400">
            <div className="text-center">
              <div className="animate-spin h-5 w-5 border-2 border-gray-300 border-t-transparent rounded-full mx-auto mb-3"></div>
              <div className="font-medium text-gray-600">No messages</div>
              <div className="text-xs mt-1">Waiting for incoming messages</div>
            </div>
          </div>
        ) : (
          <ul className="divide-y">
            {emails.map(e => <MessageItem key={e.id} email={e} />)}
          </ul>
        )}
      </div>
    </section>
  );
}
