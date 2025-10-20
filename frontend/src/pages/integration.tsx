"use client";
import { useEffect, useState } from "react";
import httpClient from "@/services/httpClient";

interface Integration {
  id: string;
  provider: string;
}

export default function IntegrationPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([]);

  const fetchIntegrations = async () => {
    const res = await httpClient.get("/integration");
    setIntegrations(res.data);
  };

  useEffect(() => { fetchIntegrations(); }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Connected Platforms</h1>
      <ul>
        {integrations.map((i) => (
          <li key={i.id} className="border p-2 mb-2">{i.provider}</li>
        ))}
      </ul>
      <button className="bg-green-500 text-white p-2 rounded">Connect GitHub</button>
      <button className="bg-blue-500 text-white p-2 rounded ml-2">Connect Coursera</button>
    </div>
  );
}
