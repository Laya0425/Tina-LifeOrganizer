// In-memory session store for Tina's conversations.
// Each conversation ID gets its own history, so sessions cannot share turns.
const conversations = new Map();

export function getConversation(conversationId) {
  return conversations.get(conversationId) || [];
}

export function addTurn(conversationId, role, content) {
  const history = conversations.get(conversationId) || [];
  history.push({ role, content });
  conversations.set(conversationId, history);
}

export function removeLastTurn(conversationId) {
  const history = conversations.get(conversationId);
  if (!history) return;

  history.pop();
  if (history.length === 0) conversations.delete(conversationId);
}

export function clearConversation(conversationId) {
  conversations.delete(conversationId);
}

export function buildAgentInput(history) {
  return history
    .map(({ role, content }) => `${role === "user" ? "User" : "Tina"}: ${content}`)
    .join("\n\n");
}
