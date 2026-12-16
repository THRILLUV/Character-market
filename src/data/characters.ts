import data from "./characters.json";

export type Character = {
  id: number;
  name: string;
  category: string;
  imageUrl: string;
  description: string;
  tone: string;
  reply: string;
};

export const characters: Character[] = data;
export const question = "내일 발표인데 너무 떨려. 어떡하지?";
