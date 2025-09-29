import { jobQueue } from "./queue";

export const generateDocumentSummary = async (documentId: string) => {
  // Placeholder for AI/NLP integration
  console.log(`📝 Generating summary for document: ${documentId}`);
  jobQueue.add("document-summary", { documentId });
};
