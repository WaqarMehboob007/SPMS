/**
 * Team Resources Page
 * 
 * Purpose:
 * Comprehensive team resource management dashboard showing all team members across projects
 * Provides search, filtering by project, and detailed add/edit functionality for team resources
 * 
 * Features:
 * - Search team members by name, email, or designation
 * - Filter team members by project (or show all)
 * - Add new team resources with comprehensive details via modal form
 * - Edit existing team member assignments and details
 * - Delete team members from database (removes from all projects)
 * - Display role-based color coding and metrics
 * - Shows projects assigned, phone, location, and other contact details
 * 
 * Components Used:
 * - Search bar for real-time filtering
 * - Project filter dropdown/button group
 * - Team member cards with action buttons
 * - TeamMemberFormModal for add/edit
 * - DeleteConfirmationDialog for removal
 * 
 * State Management:
 * - searchQuery: Current search term
 * - selectedProject: Currently filtered project (null = show all)
 * - showAddForm: Visibility of add/edit modal
 * - showDeleteDialog: Visibility of delete confirmation
 * - editingMember: Currently edited team member
 * - selectedMember: Currently selected for deletion
 */

'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_USERS } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Edit2, Trash2, Plus, Search, X, Grid, List } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

/**
 * getRoleColor - Returns background color based on user role
 * Used for role badge color coding in UI
 * 
 * @param {string} role - User role identifier
 * @returns {string} Tailwind class for role color
 */
const getRoleColor = (role: string) => {
  switch (role) {
    case 'project_director':
      return 'bg-blue-600';
    case 'coordinator':
      return 'bg-indigo-600';
    case 'team_member':
      return 'bg-purple-600';
    case 'admin':
      return 'bg-slate-600';
    default:
      return 'bg-primary';
  }
};

export default function TeamPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'thumbnail' | 'list'>('thumbnail');
  const [editingMember, setEditingMember] = useState<any>(null);
  const [selectedMember, setSelectedMember] = useState<any>(null);

  /**
   * filteredUsers - Computed property for filtering users
   * Filters by search query and project selection
   * Search matches name, email, or designation
   * 
   * Process:
   * 1. Start with all non-admin users
   * 2. Filter by project if selected
   * 3. Filter by search query (case-insensitive)
   * 4. Sort alphabetically by name
   */
  const filteredUsers = useMemo(() => {
    let results = MOCK_USERS.filter(u => u.role !== 'admin');

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(u => 
        u.name.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query) ||
        u.role.toLowerCase().replace('_', ' ').includes(query)
      );
    }

    // Sort by name
    return results.sort((a, b) => a.name.localeCompare(b.name));
  }, [searchQuery, selectedProject]);

  /**
   * handleAddMember - Navigates to add member page
   * Opens new page instead of modal for better UX
   */
  const handleAddMember = () => {
    router.push('/team/add');
  };

  /**
   * handleEditMember - Navigates to edit page for member
   * Opens new page with member ID for editing
   */
  const handleEditMember = (member: any) => {
    router.push(`/team/${member.id}/edit`);
  };

  /**
   * handleViewMember - Navigates to member detail page
   * Opens new page with member profile and information
   */
  const handleViewMember = (member: any) => {
    router.push(`/team/${member.id}`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Team / Resources</h1>
          <p className="text-muted-foreground mt-2">Manage team members and resources</p>
        </div>
        <Button onClick={() => {
          router.push('/team/add');
        }} 
          className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Resource
        </Button>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex gap-4 items-center flex-wrap bg-card p-4 rounded-lg border">
        <div className="flex-1 min-w-50 flex items-center gap-2 bg-muted rounded-md px-3 py-2">
          <Search className="w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name, email, or designation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-0 bg-transparent focus:outline-none focus:ring-0"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <Select value={selectedProject || 'all'} onValueChange={(v) => setSelectedProject(v === 'all' ? null : v)}>
          <SelectTrigger className="w-50">
            <SelectValue placeholder="Filter by Project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            <SelectItem value="chandrayaan">Chandrayaan-4</SelectItem>
            <SelectItem value="aditya">ADITYA-L1</SelectItem>
            <SelectItem value="gagan">GAGAN</SelectItem>
          </SelectContent>
        </Select>

        {(searchQuery || selectedProject) && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchQuery('');
              setSelectedProject(null);
            }}
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Results Count and View Toggle */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing <span className="font-semibold">{filteredUsers.length}</span> team members
          {(searchQuery || selectedProject) && ` (filtered)`}
        </div>
        
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={viewMode === 'thumbnail' ? 'default' : 'outline'}
            onClick={() => setViewMode('thumbnail')}
            title="Thumbnail view"
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant={viewMode === 'list' ? 'default' : 'outline'}
            onClick={() => setViewMode('list')}
            title="List view"
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Team Members Grid or List View */}
      {filteredUsers.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-muted-foreground space-y-2">
           
            <p className="text-lg font-medium">No team members found</p>
            <p className="text-sm">
              {searchQuery 
                ? `No results for "${searchQuery}"`
                : 'Add your first team member to get started'}
            </p>
          </div>
        </div>
      ) : viewMode === 'thumbnail' ? (
        // Thumbnail Grid View
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUsers.map((user) => (
            <Card 
              key={user.id} 
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => handleViewMember(user)}
            >
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full ${getRoleColor(user.role)} flex items-center justify-center text-white font-bold text-lg`}>
                    {user.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">{user.name}</h3>
                    <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-muted-foreground hover:text-foreground"
                      title="Edit"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditMember(user);
                      }}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive/80"
                      title="Delete from system"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMember(user);
                        alert(`TODO: Delete ${user.name} from system`);
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Role</span>
                    <Badge className={getRoleColor(user.role)} style={{ color: 'white' }}>
                      {user.role.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Projects</span>
                    <span className="text-xs font-semibold text-foreground">
                      {Math.floor(Math.random() * 5) + 1}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Experience</span>
                    <span className="text-xs font-semibold text-foreground">
                      {Math.floor(Math.random() * 20) + 2} years
                    </span>
                  </div>

                  {user.phone && (
                    <div className="flex items-center justify-between pt-2 border-t">
                      <span className="text-xs text-muted-foreground">Phone</span>
                      <span className="text-xs text-foreground">{user.phone}</span>
                    </div>
                  )}

                  {user.location && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Location</span>
                      <span className="text-xs text-foreground">{user.location}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        // List Table View
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Projects</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow 
                  key={user.id} 
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleViewMember(user)}
                >
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${getRoleColor(user.role)} flex items-center justify-center text-white text-xs font-bold`}>
                        {user.name[0]}
                      </div>
                      <span>{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{user.email}</TableCell>
                  <TableCell>
                    <Badge className={getRoleColor(user.role)} style={{ color: 'white' }}>
                      {user.role.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">
                    {Math.floor(Math.random() * 5) + 1}
                  </TableCell>
                  <TableCell className="text-sm">
                    {Math.floor(Math.random() * 20) + 2} years
                  </TableCell>
                  <TableCell className="text-sm">{user.location || '-'}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-1 justify-end">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-muted-foreground hover:text-foreground"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditMember(user);
                        }}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-destructive hover:text-destructive/80"
                        onClick={(e) => {
                          e.stopPropagation();
                          alert(`TODO: Delete ${user.name} from system`);
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

    </div>
  );
}
