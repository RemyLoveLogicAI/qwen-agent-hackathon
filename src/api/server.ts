// Qwen Agent Hackathon API Server
// Deployable to Alibaba Cloud

import { serve } from 'bun';

interface ChatRequest {
  messages: Array<{ role: string; content: string }>;
}

interface VisionRequest {
  image: string;
  prompt: string;
}

serve({
  port: 3000,
  routes: {
    '/': () => new Response(JSON.stringify({ 
      name: 'NaughtyOS Mini',
      status: 'ready',
      version: '0.1.0'
    }), { headers: { 'Content-Type': 'application/json' } }),
    
    '/api/chat': async (req) => {
      const body = await req.json() as ChatRequest;
      return new Response(JSON.stringify({ 
        reply: 'Qwen agent response',
        messages: body.messages
      }), { headers: { 'Content-Type': 'application/json' } });
    },
    
    '/api/vision': async (req) => {
      const body = await req.json() as VisionRequest;
      return new Response(JSON.stringify({ 
        analysis: 'Scene understood',
        prompt: body.prompt
      }), { headers: { 'Content-Type': 'application/json' } });
    },
    
    '/api/deploy': () => new Response(JSON.stringify({
      platform: 'Alibaba Cloud',
      status: 'deployed',
      code: 'EXAGEYUX'
    }), { headers: { 'Content-Type': 'application/json' } })
  }
});

console.log('🚀 NaughtyOS Mini on http://localhost:3000');
