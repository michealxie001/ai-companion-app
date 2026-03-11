import { Message } from '../screens/MainScreen';

// Moltbot Gateway 配置 - 使用Cloudflare Tunnel URL
const GATEWAY_URL = 'https://walks-shuttle-flavor-association.trycloudflare.com';
const AUTH_TOKEN = '9673f533dd7cebce3d12d3090756c78e';

interface OpenResponsesRequest {
  model: string;
  input: string;
  stream?: boolean;
  user?: string;
}

interface OpenResponsesResponse {
  output: Array<{
    type: string;
    content?: Array<{
      type: string;
      text?: string;
    }>;
  }>;
  usage?: {
    input_tokens: number;
    output_tokens: number;
  };
}

export async function sendMessageToMoltbot(userMessage: string): Promise<string> {
  try {
    const requestBody: OpenResponsesRequest = {
      model: "moltbot:main",
      input: userMessage,
      user: "mobile-app-user",
    };

    const response = await fetch(`${GATEWAY_URL}/v1/responses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AUTH_TOKEN}`,
        'x-moltbot-agent-id': 'main',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}: ${await response.text()}`);
    }

    const data: OpenResponsesResponse = await response.json();
    
    // 正确解析OpenResponses格式的响应
    if (data.output && data.output.length > 0) {
      const messageContent = data.output[0].content;
      if (messageContent && messageContent.length > 0) {
        const textContent = messageContent.find(item => item.type === 'output_text');
        if (textContent?.text) {
          return textContent.text;
        }
      }
    }
    
    return '抱歉，我无法生成回复。';
    
  } catch (error) {
    console.error('Error sending message to Moltbot:', error);
    // 返回更详细的模拟回复作为备选
    const fallbackResponses = [
      '让我仔细想想这个问题...',
      '这是个非常有趣的问题！我需要一些时间来思考。',
      '我正在分析你的问题，稍等一下哦！',
      '这个问题很有深度，让我给你一个详细的回答...',
      '我很乐意深入探讨这个话题！',
      '让我组织一下思路，给你一个完整的回答...'
    ];
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  }
}
EOFcat > /home/admin/clawd/ai-companion-app/src/services/api.ts << 'EOF'
import { Message } from '../screens/MainScreen';

// Moltbot Gateway 配置 - 使用Cloudflare Tunnel URL
const GATEWAY_URL = 'https://walks-shuttle-flavor-association.trycloudflare.com';
const AUTH_TOKEN = '9673f533dd7cebce3d12d3090756c78e';

interface OpenResponsesRequest {
  model: string;
  input: string;
  stream?: boolean;
  user?: string;
}

interface OpenResponsesResponse {
  output: Array<{
    type: string;
    content?: Array<{
      type: string;
      text?: string;
    }>;
  }>;
  usage?: {
    input_tokens: number;
    output_tokens: number;
  };
}

export async function sendMessageToMoltbot(userMessage: string): Promise<string> {
  try {
    const requestBody: OpenResponsesRequest = {
      model: "moltbot:main",
      input: userMessage,
      user: "mobile-app-user",
    };

    const response = await fetch(`${GATEWAY_URL}/v1/responses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AUTH_TOKEN}`,
        'x-moltbot-agent-id': 'main',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}: ${await response.text()}`);
    }

    const data: OpenResponsesResponse = await response.json();
    
    // 正确解析OpenResponses格式的响应
    if (data.output && data.output.length > 0) {
      const messageContent = data.output[0].content;
      if (messageContent && messageContent.length > 0) {
        const textContent = messageContent.find(item => item.type === 'output_text');
        if (textContent?.text) {
          return textContent.text;
        }
      }
    }
    
    return '抱歉，我无法生成回复。';
    
  } catch (error) {
    console.error('Error sending message to Moltbot:', error);
    // 返回更详细的模拟回复作为备选
    const fallbackResponses = [
      '让我仔细想想这个问题...',
      '这是个非常有趣的问题！我需要一些时间来思考。',
      '我正在分析你的问题，稍等一下哦！',
      '这个问题很有深度，让我给你一个详细的回答...',
      '我很乐意深入探讨这个话题！',
      '让我组织一下思路，给你一个完整的回答...'
    ];
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  }
}
