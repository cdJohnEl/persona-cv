// Chat API Route - AI/ML API Integration with Tool Calling
import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { config } from '@/config/api';
import { getSystemPrompt, getToolDefinitions } from '@/lib/persona';
import { executeGitHubActivityTool, formatToolResult } from '@/tools/github-mcp';

// Initialize OpenAI client with AI/ML API endpoint
const openai = new OpenAI({
  apiKey: config.aiml.apiKey,
  baseURL: config.aiml.baseUrl,
});

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const { messages }: { messages: ChatMessage[] } = await request.json();

    if (!config.aiml.apiKey) {
      return NextResponse.json(
        { error: 'AI/ML API key not configured' },
        { status: 500 }
      );
    }

    // Build conversation with system prompt
    const systemMessage = {
      role: 'system' as const,
      content: getSystemPrompt(),
    };

    const conversationMessages = [systemMessage, ...messages];

    // Initial API call with tools
    let response = await openai.chat.completions.create({
      model: config.aiml.model,
      messages: conversationMessages,
      tools: getToolDefinitions(),
      tool_choice: 'auto',
      temperature: 0.7,
      max_tokens: 1024,
    });

    let assistantMessage = response.choices[0].message;

    // Handle tool calls if present
    if (assistantMessage.tool_calls && assistantMessage.tool_calls.length > 0) {
      const toolResults: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [];

      for (const toolCall of assistantMessage.tool_calls) {
        if (toolCall.function.name === 'check_github_activity') {
          try {
            const args = JSON.parse(toolCall.function.arguments || '{}');
            const activity = await executeGitHubActivityTool(args);
            const formattedResult = formatToolResult(activity);

            toolResults.push({
              role: 'tool',
              tool_call_id: toolCall.id,
              content: formattedResult,
            });
          } catch (error) {
            console.error('Tool execution error:', error);
            toolResults.push({
              role: 'tool',
              tool_call_id: toolCall.id,
              content: `Error fetching GitHub activity: ${error instanceof Error ? error.message : 'Unknown error'}`,
            });
          }
        }
      }

      // Second API call with tool results
      const updatedMessages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
        ...conversationMessages,
        assistantMessage,
        ...toolResults,
      ];

      response = await openai.chat.completions.create({
        model: config.aiml.model,
        messages: updatedMessages,
        temperature: 0.7,
        max_tokens: 1024,
      });

      assistantMessage = response.choices[0].message;
    }

    return NextResponse.json({
      message: assistantMessage.content,
      toolsUsed: assistantMessage.tool_calls?.map(tc => tc.function.name) || [],
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Chat request failed' },
      { status: 500 }
    );
  }
}
