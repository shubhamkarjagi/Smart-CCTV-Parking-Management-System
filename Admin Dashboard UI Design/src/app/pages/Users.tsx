import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';

import {
  Search,
  UserPlus,
  Mail,
  UserCircle,
} from 'lucide-react';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function Users() {

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [users, setUsers] = useState<User[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  // EDIT STATES
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editRole, setEditRole] = useState('');

  // ===============================
  // FETCH USERS
  // ===============================

  useEffect(() => {

    const fetchUsers = async () => {

      try {

        const response = await fetch(
          'http://127.0.0.1:8000/api/users'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }

        const data = await response.json();

        setUsers(data);

      } catch (err) {

        console.error('Error fetching users:', err);

      

      } finally {

        setLoading(false);

      }
    };

    fetchUsers();

  }, []);

  // ===============================
  // DELETE USER
  // ===============================

  const deleteUser = async (id: number) => {

    try {

      await fetch(
        `http://127.0.0.1:8000/api/users/${id}`,
        {
          method: 'DELETE',
        }
      );

      setUsers(
        users.filter((user) => user.id !== id)
      );

      setSelectedUser(null);

    } catch (error) {

      console.error('Delete failed:', error);

    }
  };

  // ===============================
  // EDIT USER
  // ===============================

  const startEdit = () => {

    if (selectedUser) {

      setEditName(selectedUser.name);
      setEditEmail(selectedUser.email);
      setEditRole(selectedUser.role);

    }
  };

  // ===============================
  // SAVE USER
  // ===============================

  const saveUser = () => {

    if (!selectedUser) return;

    const updatedUsers = users.map((user) => {

      if (user.id === selectedUser.id) {

        return {
          ...user,
          name: editName,
          email: editEmail,
          role: editRole,
        };

      }

      return user;
    });

    setUsers(updatedUsers);

    setSelectedUser({
      ...selectedUser,
      name: editName,
      email: editEmail,
      role: editRole,
    });

    alert('User Updated Successfully');

  };

  // ===============================
  // FILTER USERS
  // ===============================

  const filteredUsers = users.filter(
    (user) =>
      user.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||

      user.email
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  // ===============================
  // LOADING
  // ===============================

  if (loading) {

    return (

      <div className="p-6 space-y-6">

        <div>

          <h1 className="text-3xl font-bold text-gray-900">
            Users
          </h1>

          <p className="text-gray-600 mt-1">
            Loading user data...
          </p>

        </div>

      </div>
    );
  }

  // ===============================
  // MAIN UI
  // ===============================

  return (

    <div className="p-6 space-y-6">

      {/* HEADER */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold text-gray-900">
            Users
          </h1>

          <p className="text-gray-600 mt-1">
            Manage registered users
          </p>

          {error && (

            <p className="text-red-600 mt-2 text-sm">
              {error}
            </p>

          )}

        </div>

        <Button className="bg-cyan-500 hover:bg-cyan-600 gap-2">

          <UserPlus className="w-4 h-4" />

          Add New User

        </Button>

      </div>

      {/* TABLE */}

      <div className="grid grid-cols-1 gap-6">

        <Card className="shadow-sm border-0 rounded-2xl">

          <CardHeader>

            <div className="flex items-center justify-between flex-wrap gap-4">

              <CardTitle className="text-xl">

                All Users ({filteredUsers.length})

              </CardTitle>

              <div className="relative w-full sm:w-80">

                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />

                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) =>
                    setSearchTerm(e.target.value)
                  }
                  className="pl-10 rounded-xl"
                />

              </div>

            </div>

          </CardHeader>

          <CardContent>

            <div className="border rounded-2xl overflow-hidden">

              <Table>

                <TableHeader>

                  <TableRow className="bg-gray-50">

                    <TableHead>Name</TableHead>

                    <TableHead>Email</TableHead>

                    <TableHead>Role</TableHead>

                    <TableHead>Actions</TableHead>

                  </TableRow>

                </TableHeader>

                <TableBody>

                  {filteredUsers.map((user) => (

                    <TableRow
                      key={user.id}
                      className="cursor-pointer hover:bg-cyan-50 transition"
                    >

                      <TableCell className="font-medium text-cyan-600 hover:underline">

                        {user.name}

                      </TableCell>

                      <TableCell>

                        {user.email}

                      </TableCell>

                      <TableCell>

                        <Badge
                          variant="default"
                          className="bg-cyan-500"
                        >

                          {user.role}

                        </Badge>

                      </TableCell>

                      <TableCell>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedUser(user);

                            setEditName(user.name);
                            setEditEmail(user.email);
                            setEditRole(user.role);
                          }}
                        >
                          View
                        </Button>

                      </TableCell>

                    </TableRow>

                  ))}

                </TableBody>

              </Table>

            </div>

          </CardContent>

        </Card>

      </div>

      {/* POPUP */}

      <Dialog
        open={!!selectedUser}
        onOpenChange={() =>
          setSelectedUser(null)
        }
      >

        <DialogContent className="sm:max-w-md rounded-3xl p-0 overflow-hidden border-0">

          {/* TOP */}

          <DialogHeader className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-6">

            <DialogTitle className="text-2xl font-bold">

              User Profile

            </DialogTitle>

          </DialogHeader>

          {selectedUser && (

            <div className="p-6 space-y-6">

              {/* PROFILE */}

              <div className="flex flex-col items-center text-center">

                <div className="w-24 h-24 rounded-full bg-cyan-100 flex items-center justify-center mb-4 shadow-lg">

                  <UserCircle className="w-14 h-14 text-cyan-600" />

                </div>

                <input
                  value={editName}
                  onChange={(e) =>
                    setEditName(e.target.value)
                  }
                  className="border rounded-xl p-2 w-full text-center text-2xl font-bold"
                />

                <input
                  value={editRole}
                  onChange={(e) =>
                    setEditRole(e.target.value)
                  }
                  className="border rounded-xl p-2 w-full text-center mt-2"
                />

              </div>

              {/* DETAILS */}

              <div className="space-y-5 border-t pt-5">

                {/* EMAIL */}

                <div className="flex items-center gap-4">

                  <div className="bg-cyan-100 p-3 rounded-full">

                    <Mail className="w-5 h-5 text-cyan-600" />

                  </div>

                  <div className="w-full">

                    <p className="text-xs text-gray-500">

                      Email Address

                    </p>

                    <input
                      value={editEmail}
                      onChange={(e) =>
                        setEditEmail(e.target.value)
                      }
                      className="border rounded-xl p-2 w-full"
                    />

                  </div>

                </div>

              </div>

              {/* BUTTONS */}

              <div className="flex gap-3 pt-2">

                <Button
                  className="flex-1 bg-cyan-500 hover:bg-cyan-600 rounded-xl h-11"
                  onClick={saveUser}
                >

                  Save Changes

                </Button>

                <Button
                  variant="outline"
                  className="flex-1 border-red-200 text-red-600 hover:bg-red-50 rounded-xl h-11"
                  onClick={() =>
                    deleteUser(selectedUser.id)
                  }
                >

                  Delete

                </Button>

              </div>

            </div>

          )}

        </DialogContent>

      </Dialog>

    </div>
  );
}