/**
 * DocumentUploadModal Component
 * 
 * Purpose:
 * Modal for uploading project documents with metadata
 * Allows users to upload files, add descriptions, and track document details
 * 
 * Features:
 * - File upload with format validation (accepts all formats)
 * - Document title and description input
 * - File type detection and display
 * - File size calculation
 * - Track upload date and uploader
 * - Support for multiple file types
 * 
 * @param {boolean} open - Controls modal visibility
 * @param {function} onOpenChange - Callback when modal should close
 * @param {function} onSubmit - Callback with submitted form data
 */

'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Upload, File, X } from 'lucide-react';

interface DocumentUploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: {
    title: string;
    description: string;
    file: File;
  }) => void;
}

export default function DocumentUploadModal({
  open,
  onOpenChange,
  onSubmit,
}: DocumentUploadModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<{
    name: string;
    size: string;
    type: string;
  } | null>(null);

  /**
   * formatFileSize - Converts bytes to human-readable format
   * Supports Bytes, KB, MB, GB with 2 decimal precision
   * 
   * @param {number} bytes - File size in bytes
   * @returns {string} Formatted file size string
   */
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  /**
   * getFileType - Extracts file extension from file name
   * Used for displaying file type badge
   * 
   * @param {string} filename - Full filename with extension
   * @returns {string} File extension (e.g., 'pdf', 'docx')
   */
  const getFileType = (filename: string): string => {
    return filename.split('.').pop()?.toLowerCase() || 'file';
  };

  /**
   * handleFileSelect - Processes file selection from input
   * Updates file preview with name, size, and type
   * 
   * @param {File} file - Selected file from input element
   */
  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setFilePreview({
      name: file.name,
      size: formatFileSize(file.size),
      type: getFileType(file.name),
    });
  };

  /**
   * handleFileInputChange - Handler for file input onChange event
   * Extracts file from event and calls handleFileSelect
   */
  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  /**
   * handleChange - Generic form field updater
   * Updates form text fields (title, description)
   */
  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  /**
   * handleRemoveFile - Clears selected file and preview
   * Resets file selection state
   */
  const handleRemoveFile = () => {
    setSelectedFile(null);
    setFilePreview(null);
  };

  /**
   * handleSubmit - Form submission handler
   * Validates required fields: title and file
   * Calls parent onSubmit callback with form data
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && selectedFile) {
      onSubmit({
        title: formData.title,
        description: formData.description,
        file: selectedFile,
      });
      // Reset form
      setFormData({ title: '', description: '' });
      setSelectedFile(null);
      setFilePreview(null);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Upload Document</DialogTitle>
          <DialogDescription>
            Upload project documents (charter, specs, plans, etc.)
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Document Title */}
          <div>
            <Label htmlFor="title">Document Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="e.g., Project Charter, Technical Specification"
            />
          </div>

          {/* Document Description */}
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Brief description of the document"
              rows={3}
            />
          </div>

          {/* File Upload */}
          <div>
            <Label>Upload File *</Label>
            {!filePreview ? (
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <label
                  htmlFor="file-input"
                  className="cursor-pointer flex flex-col items-center justify-center"
                >
                  <Upload className="w-12 h-12 text-muted-foreground mb-3" />
                  <p className="text-sm text-foreground font-medium">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    All file formats accepted (PDF, Word, Excel, etc.)
                  </p>
                </label>
                <Input
                  id="file-input"
                  type="file"
                  onChange={handleFileInputChange}
                  className="hidden"
                  accept="*/*"
                />
              </div>
            ) : (
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="p-3 bg-muted rounded-lg">
                        <File className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground truncate">
                          {filePreview.name}
                        </p>
                        <p className="text-sm text-muted-foreground">{filePreview.size}</p>
                      </div>
                      <Badge variant="outline" className="text-xs uppercase">
                        {filePreview.type}
                      </Badge>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleRemoveFile}
                      className="text-destructive hover:text-destructive/80"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!formData.title || !selectedFile}>
              <Upload className="w-4 h-4 mr-2" />
              Upload Document
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
