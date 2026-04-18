/**
 * TeamMemberForm Component
 * 
 * Purpose:
 * Full-page form for adding or editing team members
 * Replaces modal-based approach with dedicated page form
 * 
 * Features:
 * - Multi-tab form layout (Basic, Contact, Incentives, Foreign Visits)
 * - Form validation
 * - Pre-populated data for edit mode
 * - Save to localStorage and navigate on success
 * - Professional full-page layout
 */

'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { X, Plus } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { MOCK_USERS } from '@/lib/constants';

interface TeamMemberFormProps {
  initialData?: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function TeamMemberForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}: TeamMemberFormProps) {
  const [activeTab, setActiveTab] = useState('basic');
  const [formData, setFormData] = useState({
    id: initialData?.id || '',
    userId: initialData?.userId || '',
    name: initialData?.name || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    role: initialData?.role || 'team_member',
    yearsExperience: initialData?.yearsExperience || 0,
    maxQualification: initialData?.maxQualification || '',
    spsScale: initialData?.spsScale || 'SPS-01',
    placeOfPosting: initialData?.placeOfPosting || '',
    designation: initialData?.designation || '',
    officeExtension: initialData?.officeExtension || '',
    roName: initialData?.roName || '',
    remarks: initialData?.remarks || '',
    isIncentivized: initialData?.isIncentivized || false,
    incentives: {
      count: initialData?.incentives?.count || 0,
      amount: initialData?.incentives?.amount || 0,
    },
    domainExpert: initialData?.domainExpert || false,
    foreignVisits: {
      number: initialData?.foreignVisits?.number || 0,
      days: initialData?.foreignVisits?.days || 0,
      countries: initialData?.foreignVisits?.countries || [],
    },
  });

  const [countryInput, setCountryInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  /**
   * Validate form data before submission
   */
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.role) newErrors.role = 'Role is required';
    if (formData.yearsExperience < 0) newErrors.yearsExperience = 'Experience cannot be negative';
    if (formData.isIncentivized && formData.incentives.amount <= 0) {
      newErrors.incentiveAmount = 'Incentive amount must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form field changes
   */
  const handleFieldChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  /**
   * Handle nested field changes (for objects)
   */
  const handleNestedChange = (parent: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent as keyof typeof formData],
        [field]: value,
      },
    }));
  };

  /**
   * Add country to foreign visits
   */
  const addCountry = () => {
    if (countryInput.trim()) {
      setFormData(prev => ({
        ...prev,
        foreignVisits: {
          ...prev.foreignVisits,
          countries: [...prev.foreignVisits.countries, countryInput.trim()],
        },
      }));
      setCountryInput('');
    }
  };

  /**
   * Remove country from foreign visits
   */
  const removeCountry = (index: number) => {
    setFormData(prev => ({
      ...prev,
      foreignVisits: {
        ...prev.foreignVisits,
        countries: prev.foreignVisits.countries.filter((_, i) => i !== index),
      },
    }));
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
          <TabsTrigger value="incentives">Incentives</TabsTrigger>
          <TabsTrigger value="visits">Foreign Visits</TabsTrigger>
        </TabsList>

        {/* BASIC TAB */}
        <TabsContent value="basic" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">
                Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                placeholder="Full name"
                value={formData.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="email@isro.gov.in"
                value={formData.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
            </div>

            {/* Role */}
            <div className="space-y-2">
              <Label htmlFor="role">
                Role <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.role} onValueChange={(value) => handleFieldChange('role', value)}>
                <SelectTrigger id="role" className={errors.role ? 'border-red-500' : ''}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="team_member">Team Member</SelectItem>
                  <SelectItem value="project_manager">Project Manager</SelectItem>
                  <SelectItem value="program_director">Program Director</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
              {errors.role && <p className="text-sm text-red-500">{errors.role}</p>}
            </div>

            {/* Designation */}
            <div className="space-y-2">
              <Label htmlFor="designation">Designation</Label>
              <Input
                id="designation"
                placeholder="e.g., Senior Engineer"
                value={formData.designation}
                onChange={(e) => handleFieldChange('designation', e.target.value)}
              />
            </div>

            {/* Years of Experience */}
            <div className="space-y-2">
              <Label htmlFor="experience">Years of Experience</Label>
              <Input
                id="experience"
                type="number"
                min="0"
                placeholder="0"
                value={formData.yearsExperience}
                onChange={(e) => handleFieldChange('yearsExperience', parseInt(e.target.value) || 0)}
                className={errors.yearsExperience ? 'border-red-500' : ''}
              />
              {errors.yearsExperience && <p className="text-sm text-red-500">{errors.yearsExperience}</p>}
            </div>

            {/* Max Qualification */}
            <div className="space-y-2">
              <Label htmlFor="qualification">Max Qualification</Label>
              <Input
                id="qualification"
                placeholder="e.g., M.Tech, B.Tech"
                value={formData.maxQualification}
                onChange={(e) => handleFieldChange('maxQualification', e.target.value)}
              />
            </div>

            {/* SPS Scale */}
            <div className="space-y-2">
              <Label htmlFor="spsScale">SPS Scale</Label>
              <Select value={formData.spsScale} onValueChange={(value) => handleFieldChange('spsScale', value)}>
                <SelectTrigger id="spsScale">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SPS-01">SPS-01</SelectItem>
                  <SelectItem value="SPS-02">SPS-02</SelectItem>
                  <SelectItem value="SPS-03">SPS-03</SelectItem>
                  <SelectItem value="SPS-04">SPS-04</SelectItem>
                  <SelectItem value="SPS-05">SPS-05</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Remarks */}
            <div className="col-span-2 space-y-2">
              <Label htmlFor="remarks">Remarks</Label>
              <Input
                id="remarks"
                placeholder="Additional notes or remarks"
                value={formData.remarks}
                onChange={(e) => handleFieldChange('remarks', e.target.value)}
              />
            </div>
          </div>
        </TabsContent>

        {/* CONTACT TAB */}
        <TabsContent value="contact" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                placeholder="+91-80-XXXXXXXX"
                value={formData.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
              />
            </div>

            {/* Office Extension */}
            <div className="space-y-2">
              <Label htmlFor="extension">Office Extension</Label>
              <Input
                id="extension"
                placeholder="e.g., 2691-6001"
                value={formData.officeExtension}
                onChange={(e) => handleFieldChange('officeExtension', e.target.value)}
              />
            </div>

            {/* Place of Posting */}
            <div className="space-y-2">
              <Label htmlFor="posting">Place of Posting</Label>
              <Input
                id="posting"
                placeholder="e.g., Bengaluru, India"
                value={formData.placeOfPosting}
                onChange={(e) => handleFieldChange('placeOfPosting', e.target.value)}
              />
            </div>

            {/* RO Name */}
            <div className="space-y-2">
              <Label htmlFor="roName">RO Name</Label>
              <Input
                id="roName"
                placeholder="Regional Officer Name"
                value={formData.roName}
                onChange={(e) => handleFieldChange('roName', e.target.value)}
              />
            </div>
          </div>
        </TabsContent>

        {/* INCENTIVES TAB */}
        <TabsContent value="incentives" className="space-y-6">
          <div className="space-y-4">
            {/* Incentivized Checkbox */}
            <div className="flex items-center space-x-2 p-4 border rounded-lg bg-muted/50">
              <Checkbox
                id="incentivized"
                checked={formData.isIncentivized}
                onCheckedChange={(checked) => handleFieldChange('isIncentivized', checked)}
              />
              <Label htmlFor="incentivized" className="cursor-pointer font-medium">
                This member has incentives
              </Label>
            </div>

            {formData.isIncentivized && (
              <div className="grid grid-cols-2 gap-6 p-4 border rounded-lg bg-blue-50">
                {/* Incentive Count */}
                <div className="space-y-2">
                  <Label htmlFor="incentiveCount">Number of Incentives</Label>
                  <Input
                    id="incentiveCount"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={formData.incentives.count}
                    onChange={(e) =>
                      handleNestedChange('incentives', 'count', parseInt(e.target.value) || 0)
                    }
                  />
                </div>

                {/* Incentive Amount */}
                <div className="space-y-2">
                  <Label htmlFor="incentiveAmount">Total Incentive Amount (₹)</Label>
                  <Input
                    id="incentiveAmount"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={formData.incentives.amount}
                    onChange={(e) =>
                      handleNestedChange('incentives', 'amount', parseInt(e.target.value) || 0)
                    }
                    className={errors.incentiveAmount ? 'border-red-500' : ''}
                  />
                  {errors.incentiveAmount && (
                    <p className="text-sm text-red-500">{errors.incentiveAmount}</p>
                  )}
                </div>
              </div>
            )}

            {/* Domain Expert Checkbox */}
            <div className="flex items-center space-x-2 p-4 border rounded-lg bg-muted/50">
              <Checkbox
                id="domainExpert"
                checked={formData.domainExpert}
                onCheckedChange={(checked) => handleFieldChange('domainExpert', checked)}
              />
              <Label htmlFor="domainExpert" className="cursor-pointer font-medium">
                Mark as Domain Expert
              </Label>
            </div>
          </div>
        </TabsContent>

        {/* FOREIGN VISITS TAB */}
        <TabsContent value="visits" className="space-y-6">
          <div className="space-y-6">
            {/* Number and Days */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="visitNumber">Number of Foreign Visits</Label>
                <Input
                  id="visitNumber"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={formData.foreignVisits.number}
                  onChange={(e) =>
                    handleNestedChange('foreignVisits', 'number', parseInt(e.target.value) || 0)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="visitDays">Total Days Visited</Label>
                <Input
                  id="visitDays"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={formData.foreignVisits.days}
                  onChange={(e) =>
                    handleNestedChange('foreignVisits', 'days', parseInt(e.target.value) || 0)
                  }
                />
              </div>
            </div>

            {/* Countries */}
            <div className="space-y-3">
              <Label>Countries Visited</Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter country name"
                  value={countryInput}
                  onChange={(e) => setCountryInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCountry();
                    }
                  }}
                />
                <Button
                  type="button"
                  onClick={addCountry}
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </Button>
              </div>

              {/* Display Added Countries */}
              {formData.foreignVisits.countries.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.foreignVisits.countries.map((country, index) => (
                    <Badge key={index} variant="secondary" className="gap-2">
                      {country}
                      <button
                        type="button"
                        onClick={() => removeCountry(index)}
                        className="ml-1 hover:text-red-600"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Form Actions */}
      <div className="flex gap-4 pt-6 border-t">
        <Button
          type="submit"
          disabled={isLoading}
          className="gap-2"
        >
          {isLoading ? 'Saving...' : initialData?.id ? 'Update Member' : 'Add Member'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
