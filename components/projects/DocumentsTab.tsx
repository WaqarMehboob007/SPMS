/**
 * DocumentsTab Component
 * 
 * Purpose:
 * Manages project documents with upload, download, and deletion capabilities
 * Provides document storage and tracking for project charters, specifications, and plans
 * 
 * Features:
 * - List all project documents with file icons and metadata
 * - Upload new documents with title and description via modal
 * - Show file size, upload date, and uploader information
 * - Download documents (triggers browser download dialog)
 * - Delete documents with confirmation
 * - Support for multiple file types (PDF, Word, Excel, etc.)
 * - File preview with type badges
 * 
 * @param {Project} project - Project object (used for project context)
 * 
 * Props Drilled: project from parent tab component
 * 
 * State Management:
 * - showUploadForm: Controls visibility of document upload modal
 * - showDeleteDialog: Controls visibility of delete confirmation
 * - documents: Array of uploaded documents with metadata
 * - selectedDocument: Currently selected document for delete operation
 * 
 * Callbacks:
 * - handleUpload(formData): Processes new document upload
 * - handleDownload(document): Triggers file download download dialog
 * - handleDelete(document): Opens delete confirmation for document
 * - handleConfirmDelete(): Executes document deletion
 */

'use client';

import React, { useState } from 'react';
import { Project } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Upload, Trash2, Download, File, FileText } from 'lucide-react';
import DocumentUploadModal from './DocumentUploadModal';
import DeleteConfirmationDialog from './DeleteConfirmationDialog';

interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: Date;
  uploadedBy: string;
  description?: string;
}

interface DocumentsTabProps {
  project: Project;
}

export default function DocumentsTab({ project }: DocumentsTabProps) {
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: '1',
      name: 'Project Charter',
      type: 'pdf',
      size: 2500000,
      uploadedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      uploadedBy: 'John Doe',
      description: 'Project charter and scope document'
    },
    {
      id: '2',
      name: 'Technical Specification',
      type: 'docx',
      size: 1800000,
      uploadedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      uploadedBy: 'Jane Smith',
      description: 'Technical specifications and design docs'
    },
    {
      id: '3',
      name: 'Budget Plan',
      type: 'xlsx',
      size: 950000,
      uploadedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      uploadedBy: 'Mike Johnson',
      description: 'Financial budget and allocation details'
    }
  ]);

  /**
   * getFileIcon - Returns appropriate icon based on file type
   * Shows text file icon for documents, generic file icon for others
   * 
   * @param {string} type - File extension/type
   * @returns {JSX.Element} Icon component
   */
  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
      case 'docx':
      case 'doc':
        return <FileText className="w-5 h-5 text-destructive" />;
      default:
        return <File className="w-5 h-5 text-muted-foreground" />;
    }
  };

  /**
   * formatFileSize - Converts bytes to human-readable format
   * Supports Bytes, KB, MB, GB with proper conversion
   * 
   * @param {number} bytes - Size in bytes
   * @returns {string} Formatted file size
   */
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  /**
   * handleUpload - Processes new document upload
   * Adds document to list and closes upload modal
   * In real app would upload to server/cloud storage
   */
  const handleUpload = (uploadData: { title: string; description: string; file: File }) => {
    const newDoc: Document = {
      id: `doc-${Date.now()}`,
      name: uploadData.title,
      type: uploadData.file.name.split('.').pop()?.toLowerCase() || 'file',
      size: uploadData.file.size,
      uploadedAt: new Date(),
      uploadedBy: 'Current User',
      description: uploadData.description,
    };
    setDocuments([...documents, newDoc]);
    setShowUploadForm(false);
    console.log('Uploaded document:', newDoc);
    // TODO: Integrate with file upload service (AWS S3, Firebase, etc.)
  };

  /**
   * handleDownload - Triggers browser download dialog
   * In real app would download from server file storage
   * 
   * @param {Document} document - Document to download
   */
  const handleDownload = (document: Document) => {
    console.log('Downloading document:', document);
    // TODO: Implement actual file download using fetch or direct link
    // This would typically show browser's "Save As" dialog
    alert(`Downloading: ${document.name}`);
  };

  /**
   * handleDeleteDocument - Opens delete confirmation dialog
   * Sets document for deletion before showing confirmation
   */
  const handleDeleteDocument = (document: Document) => {
    setSelectedDocument(document);
    setShowDeleteDialog(true);
  };

  /**
   * handleConfirmDelete - Executes document deletion
   * Removes document from list after user confirms
   */
  const handleConfirmDelete = () => {
    if (selectedDocument) {
      setDocuments(documents.filter(doc => doc.id !== selectedDocument.id));
      setShowDeleteDialog(false);
      setSelectedDocument(null);
      console.log('Deleted document:', selectedDocument);
      // TODO: Integrate with backend to delete from file storage
    }
  };

  if (documents.length === 0) {
    return (
      <div className="space-y-4">
        <Button onClick={() => setShowUploadForm(true)}>
          <Upload className="w-4 h-4 mr-2" />
          Upload Document
        </Button>
        <div className="text-center py-12 text-muted-foreground border-2 border-dashed border-border rounded-lg">
          <File className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No documents uploaded yet</p>
          <p className="text-sm mt-2">Upload project documents like charters, specs, and plans</p>
        </div>

        {/* Modals */}
        <DocumentUploadModal
          open={showUploadForm}
          onOpenChange={setShowUploadForm}
          onSubmit={handleUpload}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Button onClick={() => setShowUploadForm(true)}>
        <Upload className="w-4 h-4 mr-2" />
        Upload Document
      </Button>

      <div className="space-y-3">
        {documents.map((doc) => (
          <Card key={doc.id}>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-muted rounded-lg shrink-0">
                  {getFileIcon(doc.type)}
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{doc.name}</h3>
                      <p className="text-sm text-muted-foreground">{doc.description}</p>
                    </div>
                    <Badge variant="outline" className="text-xs uppercase">
                      {doc.type}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-3 text-xs text-muted-foreground">
                    <div>
                      <p className="font-medium text-foreground">{formatFileSize(doc.size)}</p>
                      <p>File size</p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{doc.uploadedAt.toLocaleDateString()}</p>
                      <p>Uploaded</p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{doc.uploadedBy}</p>
                      <p>Uploaded by</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs"
                      onClick={() => handleDownload(doc)}
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Download
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive/80"
                      onClick={() => handleDeleteDocument(doc)}
                    >
                      <Trash2 className="w-3 h-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modals */}
      <DocumentUploadModal
        open={showUploadForm}
        onOpenChange={setShowUploadForm}
        onSubmit={handleUpload}
      />
      <DeleteConfirmationDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={handleConfirmDelete}
        title="Delete Document"
        description={`Are you sure you want to delete "${selectedDocument?.name}"? This action cannot be undone.`}
      />
    </div>
  );
}
