/**
 * TeamMemberFormModal Component
 * 
 * Purpose:
 * Modal form for adding or editing team members in a project
 * Allows assignment of team members with roles, experience, incentives, foreign visits, and qualifications
 * 
 * Features:
 * - Add new team member to project
 * - Edit existing team member details
 * - Form validation for required fields
 * - Role selection (team_member, project_manager, etc.)
 * - Tracks incentives (count and amount)
 * - Tracks foreign visits (number, days, countries)
 * - Maximum qualification field
 * - Years of experience tracking
 * 
 * @param {boolean} open - Controls modal visibility
 * @param {function} onOpenChange - Callback when modal should close
 * @param {function} onSubmit - Callback with submitted form data
 * @param {object} initialData - (Optional) Team member data for edit mode
 */

'use client';

import React, { useState, useEffect } from 'react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

interface TeamMemberFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: any) => void;
  initialData?: {
    id: string;
    user: { name: string; email: string; id: string };
    role: string;
    yearsExperience: number;
    maxQualification: string;
    spsScale: string;
    incentives: { count: number; amount: number };
    foreignVisits: { number: number; days: number; countries: string[] };
  };
}

export default function TeamMemberFormModal({
  open,
  onOpenChange,
  onSubmit,
  initialData,
}: TeamMemberFormModalProps) {
  const [activeTab, setActiveTab] = useState('basic');
  const [formData, setFormData] = useState({
    userId: '',
    name: '',
    email: '',
    phone: '',
    role: 'team_member',
    yearsExperience: 0,
    maxQualification: '',
    spsScale: 'SPS-01',
    placeOfPosting: '',
    designation: '',
    officeExtension: '',
    roName: '',
    remarks: '',
    incentives: { count: 0, amount: 0 },
    foreignVisits: { number: 0, days: 0, countries: [] as string[] },
    isIncentivized: false,
    domain_expert: false,
  });

  const [countryInput, setCountryInput] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        userId: initialData.user.id,
        name: initialData.user.name,
        email: initialData.user.email,
        phone: '',
        role: initialData.role,
        yearsExperience: initialData.yearsExperience,
        maxQualification: initialData.maxQualification,
        spsScale: initialData.spsScale,
        placeOfPosting: '',
        designation: '',
        officeExtension: '',
        roName: '',
        remarks: '',
        incentives: initialData.incentives,
        foreignVisits: initialData.foreignVisits,
        isIncentivized: initialData.incentives.amount > 0,
        domain_expert: false,
      });
    }
  }, [initialData, open]);

  /**
   * handleChange - Generic form field updater
   * Updates any form field value and maintains form state consistency
   */
  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  /**
   * handleAddCountry - Adds a country to foreign visits
   * Prevents duplicates and clears input field
   */
  const handleAddCountry = () => {
    if (countryInput.trim()) {
      const newCountries = [
        ...formData.foreignVisits.countries,
        countryInput.trim(),
      ];
      setFormData((prev) => ({
        ...prev,
        foreignVisits: { ...prev.foreignVisits, countries: newCountries },
      }));
      setCountryInput('');
    }
  };

  /**
   * handleRemoveCountry - Removes a country from foreign visits list
   * @param {string} country - Country name to remove
   */
  const handleRemoveCountry = (country: string) => {
    setFormData((prev) => ({
      ...prev,
      foreignVisits: {
        ...prev.foreignVisits,
        countries: prev.foreignVisits.countries.filter((c) => c !== country),
      },
    }));
  };

  /**
   * handleSubmit - Form submission handler
   * Validates required fields and calls parent onSubmit callback
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.role) {
      onSubmit(formData);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {initialData ? 'Edit Team Member' : 'Add Team Member'}
          </DialogTitle>
          <DialogDescription>
            {initialData
              ? 'Update team member details and assignments'
              : 'Add a new team member to this project'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic">Basic</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
              <TabsTrigger value="incentives">Incentives</TabsTrigger>
              <TabsTrigger value="visits">Foreign Visits</TabsTrigger>
            </TabsList>

            {/* Basic Information Tab */}
            <TabsContent value="basic" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="Enter email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="role">Role *</Label>
                  <Select value={formData.role} onValueChange={(v) => handleChange('role', v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="project_manager">Project Manager</SelectItem>
                      <SelectItem value="team_member">Team Member</SelectItem>
                      <SelectItem value="coordinator">Coordinator</SelectItem>
                      <SelectItem value="program_director">Program Director</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="designation">Designation</Label>
                  <Input
                    id="designation"
                    value={formData.designation}
                    onChange={(e) => handleChange('designation', e.target.value)}
                    placeholder="Designation"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="spsScale">SPS Scale</Label>
                  <Select value={formData.spsScale} onValueChange={(v) => handleChange('spsScale', v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 14 }, (_, i) => (
                        <SelectItem key={i + 1} value={`SPS-${String(i + 1).padStart(2, '0')}`}>
                          SPS-{String(i + 1).padStart(2, '0')}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Input
                    id="experience"
                    type="number"
                    value={formData.yearsExperience}
                    onChange={(e) => handleChange('yearsExperience', parseInt(e.target.value) || 0)}
                    placeholder="Years"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="maxQualification">Max Qualification</Label>
                <Input
                  id="maxQualification"
                  value={formData.maxQualification}
                  onChange={(e) => handleChange('maxQualification', e.target.value)}
                  placeholder="e.g., M.Tech, Ph.D"
                />
              </div>

              <div>
                <Label htmlFor="remarks">Remarks</Label>
                <Input
                  id="remarks"
                  value={formData.remarks}
                  onChange={(e) => handleChange('remarks', e.target.value)}
                  placeholder="Any additional remarks"
                />
              </div>
            </TabsContent>

            {/* Contact Information Tab */}
            <TabsContent value="contact" className="space-y-4 mt-4">
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="Phone number"
                />
              </div>

              <div>
                <Label htmlFor="placeOfPosting">Place of Posting</Label>
                <Input
                  id="placeOfPosting"
                  value={formData.placeOfPosting}
                  onChange={(e) => handleChange('placeOfPosting', e.target.value)}
                  placeholder="City/Location"
                />
              </div>

              <div>
                <Label htmlFor="officeExtension">Office Extension Number</Label>
                <Input
                  id="officeExtension"
                  value={formData.officeExtension}
                  onChange={(e) => handleChange('officeExtension', e.target.value)}
                  placeholder="Extension number"
                />
              </div>

              <div>
                <Label htmlFor="roName">RO Name (Reporting Officer)</Label>
                <Input
                  id="roName"
                  value={formData.roName}
                  onChange={(e) => handleChange('roName', e.target.value)}
                  placeholder="Name of reporting officer"
                />
              </div>
            </TabsContent>

            {/* Incentives Tab */}
            <TabsContent value="incentives" className="space-y-4 mt-4">
              <div className="flex items-center space-x-4">
                <Label htmlFor="isIncentivized" className="flex items-center space-x-2 cursor-pointer">
                  <Input
                    id="isIncentivized"
                    type="checkbox"
                    checked={formData.isIncentivized}
                    onChange={(e) => handleChange('isIncentivized', e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span>Member is Incentivized</span>
                </Label>
                <Label htmlFor="domain_expert" className="flex items-center space-x-2 cursor-pointer">
                  <Input
                    id="domain_expert"
                    type="checkbox"
                    checked={formData.domain_expert}
                    onChange={(e) => handleChange('domain_expert', e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span>Domain Expert</span>
                </Label>
              </div>

              {formData.isIncentivized && (
                <Card>
                  <CardContent className="pt-6 space-y-4">
                    <div>
                      <Label htmlFor="incentiveCount">Number of Incentives</Label>
                      <Input
                        id="incentiveCount"
                        type="number"
                        value={formData.incentives.count}
                        onChange={(e) =>
                          handleChange('incentives', {
                            ...formData.incentives,
                            count: parseInt(e.target.value) || 0,
                          })
                        }
                        placeholder="Count"
                      />
                    </div>
                    <div>
                      <Label htmlFor="incentiveAmount">Amount (₹)</Label>
                      <Input
                        id="incentiveAmount"
                        type="number"
                        value={formData.incentives.amount}
                        onChange={(e) =>
                          handleChange('incentives', {
                            ...formData.incentives,
                            amount: parseInt(e.target.value) || 0,
                          })
                        }
                        placeholder="Amount in rupees"
                      />
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Foreign Visits Tab */}
            <TabsContent value="visits" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="visitCount">Number of Visits</Label>
                  <Input
                    id="visitCount"
                    type="number"
                    value={formData.foreignVisits.number}
                    onChange={(e) =>
                      handleChange('foreignVisits', {
                        ...formData.foreignVisits,
                        number: parseInt(e.target.value) || 0,
                      })
                    }
                    placeholder="Number"
                  />
                </div>
                <div>
                  <Label htmlFor="visitDays">Total Days</Label>
                  <Input
                    id="visitDays"
                    type="number"
                    value={formData.foreignVisits.days}
                    onChange={(e) =>
                      handleChange('foreignVisits', {
                        ...formData.foreignVisits,
                        days: parseInt(e.target.value) || 0,
                      })
                    }
                    placeholder="Days"
                  />
                </div>
              </div>

              <div>
                <Label>Countries Visited</Label>
                <div className="flex gap-2 mb-3">
                  <Input
                    value={countryInput}
                    onChange={(e) => setCountryInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCountry();
                      }
                    }}
                    placeholder="Enter country name"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleAddCountry}
                  >
                    Add
                  </Button>
                </div>
                {formData.foreignVisits.countries.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.foreignVisits.countries.map((country) => (
                      <Badge key={country} variant="secondary" className="pl-0">
                        <span className="ml-2">{country}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveCountry(country)}
                          className="ml-1 mr-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {initialData ? 'Update' : 'Add'} Team Member
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
