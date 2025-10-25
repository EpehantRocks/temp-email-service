import { useEffect, useState } from "react";
import Header from "./components/Header";
import AddressBar from "./components/AddressBar";
import Inbox from "./components/Inbox";
import useInterval from "./hooks/useInterval";
import { generateAddress, fetchEmails, deleteByAddress } from "./lib/api";

export default function App() {
  const [address, setAddress] = useState(localStorage.getItem("addr") || "");
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(false);

  const ensureAddr = async () => {
    if (!address) {
      try {
        const data = await generateAddress();
        setAddress(data.address);
        localStorage.setItem("addr", data.address);
      } catch (err) {
        console.error("Failed to generate address:", err);
      }
    }
  };

  const refresh = async () => {
    if (!address) return;
    setLoading(true);
    try {
      const list = await fetchEmails(address);
      setEmails(list);
    } catch (err) {
      console.error("Failed to fetch emails:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    ensureAddr().then(refresh); 
  }, []);

  useInterval(refresh, 12000);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      alert("✓ Email address copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy:", err);
      alert("Failed to copy");
    }
  };

  const onRandom = async () => {
    try {
      localStorage.removeItem("addr");
      setEmails([]);
      const data = await generateAddress();
      setAddress(data.address);
      localStorage.setItem("addr", data.address);
      // Fetch emails for new address
      const list = await fetchEmails(data.address);
      setEmails(list);
    } catch (err) {
      console.error("Failed to generate new address:", err);
    }
  };

  const onDelete = async () => {
    if (!address) return;
    try {
      await deleteByAddress(address);
      setEmails([]);
      alert("✓ All emails deleted");
    } catch (err) {
      console.error("Failed to delete:", err);
    }
  };

  const onChange = async () => { 
    await onRandom(); 
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <AddressBar 
        address={address} 
        onCopy={onCopy} 
        onRandom={onRandom} 
        onDelete={onDelete} 
        onChange={onChange} 
      />
      <Inbox emails={emails} loading={loading} onRefresh={refresh} />
    </div>
  );
}
