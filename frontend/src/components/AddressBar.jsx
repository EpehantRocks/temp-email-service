import { FiCopy, FiRefreshCw, FiTrash2, FiShuffle, FiMoreHorizontal } from "react-icons/fi";

export default function AddressBar({ address, onCopy, onRandom, onDelete, onChange }) {
  return (
    <div className="max-w-4xl mx-auto mt-8 px-4">
      <div className="rounded-xl border bg-white shadow-sm">
        <div className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <input 
            readOnly 
            value={address} 
            className="w-full font-mono text-lg bg-gray-50 rounded px-3 py-2 border focus:outline-none focus:ring-2 focus:ring-purple-500" 
          />
          <div className="flex gap-3 text-sm flex-wrap">
            <button className="btn" onClick={onCopy}>
              <FiCopy className="inline mr-1" />copy
            </button>
            <button className="btn" onClick={onRandom}>
              <FiShuffle className="inline mr-1" />random
            </button>
            <button className="btn" onClick={onChange}>
              <FiRefreshCw className="inline mr-1" />change
            </button>
            <button className="btn" onClick={onDelete}>
              <FiTrash2 className="inline mr-1" />delete
            </button>
            <button className="btn">
              <FiMoreHorizontal className="inline mr-1" />more
            </button>
          </div>
        </div>
      </div>
      <style>{`.btn{padding:.5rem .75rem;border:1px solid #e5e7eb;border-radius:.5rem;background:#fff;cursor:pointer;transition:all 0.2s;} .btn:hover{background:#f9fafb;border-color:#d1d5db;}`}</style>
    </div>
  );
}
