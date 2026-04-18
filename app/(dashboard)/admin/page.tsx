'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Users, 
  Lock, 
  Settings, 
  Shield, 
  Bell, 
  Key, 
  Database,
  Workflow,
  Box,
  Tag,
  Zap,
  Plus, 
  Edit2, 
  Trash2, 
  Check, 
  X
} from 'lucide-react';

export default function AdminSettings() {
  const [selectedTab, setSelectedTab] = useState('users');
  const [users, setUsers] = useState([
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin', status: 'active', lastLogin: '2024-04-10' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'project_manager', status: 'active', lastLogin: '2024-04-09' },
    { id: '3', name: 'Bob Wilson', email: 'bob@example.com', role: 'team_member', status: 'inactive', lastLogin: '2024-04-01' },
  ]);

  const [roles, setRoles] = useState([
    { id: '1', name: 'Admin', description: 'Full system access', permissions: ['create', 'read', 'update', 'delete', 'approve'] },
    { id: '2', name: 'Project Manager', description: 'Manage projects and teams', permissions: ['create', 'read', 'update', 'approve'] },
    { id: '3', name: 'Team Member', description: 'View assigned tasks', permissions: ['read'] },
  ]);

  const [statuses, setStatuses] = useState([
    { id: '1', name: 'Active', color: 'bg-green-500' },
    { id: '2', name: 'In Progress', color: 'bg-blue-500' },
    { id: '3', name: 'On Hold', color: 'bg-yellow-500' },
    { id: '4', name: 'Deprecated', color: 'bg-red-500' },
  ]);

  const [tags, setTags] = useState([
    { id: '1', name: 'Urgent', color: '#ff6b6b' },
    { id: '2', name: 'Important', color: '#ffd93d' },
    { id: '3', name: 'Review', color: '#6bcf7f' },
    { id: '4', name: 'Documentation', color: '#4d96ff' },
  ]);

  // ============= USERS MANAGEMENT =============
  const UsersTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Users & Access Management</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm"><Plus className="w-4 h-4 mr-2" />Add User</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input placeholder="Full Name" />
              <Input placeholder="Email Address" type="email" />
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map(r => <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>)}
                </SelectContent>
              </Select>
              <Button className="w-full">Create User</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map(user => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell><Badge variant="outline">{user.role}</Badge></TableCell>
                  <TableCell>
                    <Badge className={user.status === 'active' ? 'bg-green-500' : 'bg-gray-500'}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{user.lastLogin}</TableCell>
                  <TableCell className="space-x-2">
                    <Button variant="ghost" size="sm"><Edit2 className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="sm"><Trash2 className="w-4 h-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  // ============= ROLES & PERMISSIONS =============
  const RolesTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Roles & Permissions</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm"><Plus className="w-4 h-4 mr-2" />Create Role</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Role</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input placeholder="Role Name" />
              <Input placeholder="Description" />
              <div className="space-y-2">
                <label className="text-sm font-medium">Permissions</label>
                <div className="space-y-2">
                  {['Create', 'Read', 'Update', 'Delete', 'Approve', 'Export'].map(perm => (
                    <div key={perm} className="flex items-center gap-2">
                      <input type="checkbox" id={perm} className="w-4 h-4" />
                      <label htmlFor={perm}>{perm}</label>
                    </div>
                  ))}
                </div>
              </div>
              <Button className="w-full">Create Role</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roles.map(role => (
          <Card key={role.id}>
            <CardHeader>
              <CardTitle className="text-base">{role.name}</CardTitle>
              <CardDescription>{role.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-sm font-medium">Permissions:</div>
                <div className="flex flex-wrap gap-2">
                  {role.permissions.map(perm => (
                    <Badge key={perm} variant="secondary">{perm}</Badge>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm"><Edit2 className="w-4 h-4 mr-2" />Edit</Button>
                <Button variant="outline" size="sm"><Trash2 className="w-4 h-4 mr-2" />Delete</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  // ============= STATUS & TAGS =============
  const StatusTagsTab = () => (
    <div className="space-y-6">
      {/* Statuses */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Project Statuses</h3>
          <Button size="sm"><Plus className="w-4 h-4 mr-2" />Add Status</Button>
        </div>
        <div className="space-y-2">
          {statuses.map(status => (
            <div key={status.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded ${status.color}`}></div>
                <span className="font-medium">{status.name}</span>
              </div>
              <div className="space-x-2">
                <Button variant="ghost" size="sm"><Edit2 className="w-4 h-4" /></Button>
                <Button variant="ghost" size="sm"><Trash2 className="w-4 h-4" /></Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Tags</h3>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm"><Plus className="w-4 h-4 mr-2" />Add Tag</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Tag</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input placeholder="Tag Name" />
                <div>
                  <label className="text-sm font-medium">Color</label>
                  <Input type="color" className="w-full h-10" />
                </div>
                <Button className="w-full">Create Tag</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <Badge key={tag.id} style={{ backgroundColor: tag.color }} className="text-white cursor-pointer">
              {tag.name}
              <X className="w-3 h-3 ml-1" />
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );

  // ============= NOTIFICATIONS & TEMPLATES =============
  const NotificationsTab = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Notification Settings</h3>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Email Notifications</CardTitle>
            <CardDescription>Configure email notification triggers</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Project Approval Notifications</label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Task Assignment Notifications</label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Alert Notifications</label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Milestone Completion Notifications</label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Bug Digest (Weekly)</label>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">In-App Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Enable In-App Notifications</label>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Show Sound on Notification</label>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Show Desktop Notifications</label>
              <Switch />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // ============= SECURITY SETTINGS =============
  const SecurityTab = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Security Settings</h3>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Password Policy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Minimum Password Length</label>
            <Input type="number" defaultValue="8" min="6" max="20" />
          </div>
          <div>
            <label className="text-sm font-medium">Password Expiry (days)</label>
            <Input type="number" defaultValue="90" min="0" />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Require Uppercase Letters</label>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Require Numbers</label>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Require Special Characters</label>
            <Switch />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Two-Factor Authentication</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Enable 2FA for All Users</label>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">2FA for Admin Users Only</label>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Active Sessions</CardTitle>
          <CardDescription>Manage active user sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Chrome - Windows</TableCell>
                <TableCell>192.168.1.100</TableCell>
                <TableCell>Now</TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">Logout</Button>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Safari - macOS</TableCell>
                <TableCell>192.168.1.101</TableCell>
                <TableCell>2 hours ago</TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">Logout</Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  // ============= SYSTEM CONFIGURATION =============
  const SystemConfigTab = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">System Configuration</h3>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">General Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Timezone</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select Timezone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="utc">UTC</SelectItem>
                <SelectItem value="pst">PST (UTC-8)</SelectItem>
                <SelectItem value="est">EST (UTC-5)</SelectItem>
                <SelectItem value="gmt">GMT (UTC+0)</SelectItem>
                <SelectItem value="pkt">PKT (UTC+5)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium">Default Language</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="ur">Urdu</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Feature Flags</CardTitle>
          <CardDescription>Enable/disable experimental features</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Advanced Reporting</label>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">AI Recommendations</label>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Budget Forecasting</label>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Branding</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Application Logo</label>
            <Button variant="outline" className="w-full">Upload Logo</Button>
          </div>
          <div>
            <label className="text-sm font-medium">Application Name</label>
            <Input defaultValue="Satellite Program Management System" />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Settings</h1>
        <p className="text-muted-foreground mt-2">Manage system configuration and user access</p>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid grid-cols-3 w-full lg:w-auto lg:grid-cols-5">
          <TabsTrigger value="users" className="flex items-center gap-2 text-xs lg:text-sm">
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">Users</span>
          </TabsTrigger>
          <TabsTrigger value="roles" className="flex items-center gap-2 text-xs lg:text-sm">
            <Shield className="w-4 h-4" />
            <span className="hidden sm:inline">Roles</span>
          </TabsTrigger>
          <TabsTrigger value="status" className="flex items-center gap-2 text-xs lg:text-sm">
            <Tag className="w-4 h-4" />
            <span className="hidden sm:inline">Status</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2 text-xs lg:text-sm">
            <Bell className="w-4 h-4" />
            <span className="hidden sm:inline">Alerts</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2 text-xs lg:text-sm">
            <Lock className="w-4 h-4" />
            <span className="hidden sm:inline">Security</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="mt-6">
          <UsersTab />
        </TabsContent>

        <TabsContent value="roles" className="mt-6">
          <RolesTab />
        </TabsContent>

        <TabsContent value="status" className="mt-6">
          <StatusTagsTab />
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <NotificationsTab />
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          <SecurityTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
