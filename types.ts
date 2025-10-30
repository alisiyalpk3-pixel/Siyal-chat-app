
export enum Sender {
  User = 'user',
  Bot = 'bot',
  System = 'system',
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
}
