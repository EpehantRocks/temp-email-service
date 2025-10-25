import { useState } from "react";

export default function MessageItem({ email }) {
  const [open, setOpen] = useState(false);
  
  return (
    <li>
      <button 
        className="w-full text-left p-4 hover:bg-gray-50 transition-colors" 
        onClick={() => setOpen(v => !v)}
      >
        <div className="flex justify-between items-start gap-4">
          <div className="font-medium text-gray-900 flex-1">
            {email.subject || "(no subject)"}
          </div>
          <div className="text-xs text-gray-500 whitespace-nowrap">
            {new Date(email.timestamp).toLocaleString()}
          </div>
        </div>
        <div className="text-sm text-gray-600 mt-1">
          {email.fromName || email.fromEmail}
        </div>
      </button>
      {open && (
        <div className="px-4 pb-4 text-sm border-t bg-gray-50">
          <div className="pt-3">
            {email.html ? (
              <iframe 
                className="w-full h-64 border rounded bg-white" 
                srcDoc={email.html}
                sandbox="allow-same-origin"
                title="Email content"
              />
            ) : (
              <pre className="whitespace-pre-wrap font-sans bg-white p-3 rounded border">
                {email.text}
              </pre>
            )}
            {email.attachments?.length > 0 && (
              <div className="mt-2 text-xs text-gray-500">
                📎 Attachments: {email.attachments.map(a => a.filename || a.id).join(", ")}
              </div>
            )}
          </div>
        </div>
      )}
    </li>
  );
}
