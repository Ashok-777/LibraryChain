import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackButton } from '@/components/layout/BackButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getCurrentUser } from '@/lib/auth';
import { getAllBooks, getAllTransactions } from '@/lib/api';
import { MOCK_USERS } from '@/constants/mockData';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Users, Activity, DollarSign, Plus, Search, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AdminDashboard() {
  const currentUser = getCurrentUser();
  const allBooks = getAllBooks();
  const allTransactions = getAllTransactions();
  const managedUsers = MOCK_USERS.filter(u => u.adminId === currentUser?.id);

  const activeTransactions = allTransactions.filter(t => t.status === 'active' || t.status === 'overdue');
  const totalFines = managedUsers.reduce((sum, u) => sum + u.totalFines, 0);
  const overdueCount = allTransactions.filter(t => t.status === 'overdue').length;
  const todayIssues = allTransactions.filter(txn => {
    const txnDate = new Date(txn.issueDate);
    const today = new Date();
    return txnDate.toDateString() === today.toDateString();
  }).length;

  return (
    <div className="min-h-screen flex flex-col bg-bg-base">
      <Navbar />

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <BackButton fallbackPath="/admin/dashboard" />
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-primary mb-2">
              Admin Dashboard
            </h1>
            <p className="text-text-subtle">Manage books, users, and monitor library operations</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="border-2 hover:border-brand transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardDescription>Total Books</CardDescription>
                  <BookOpen className="size-5 text-brand" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-serif font-bold text-brand mb-1">{allBooks.length}</div>
                <div className="text-xs text-text-muted">
                  {allBooks.filter(b => b.availableQuantity > 0).length} available
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardDescription>Active Users</CardDescription>
                  <Users className="size-5 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-serif font-bold text-primary mb-1">{managedUsers.length}</div>
                <div className="text-xs text-text-muted">Under your management</div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-brand transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardDescription>Active Issues</CardDescription>
                  <Activity className="size-5 text-brand" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-serif font-bold text-brand mb-1">{activeTransactions.length}</div>
                <div className="text-xs text-text-muted">{overdueCount} overdue</div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-emphasis transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardDescription>Total Fines</CardDescription>
                  <DollarSign className="size-5 text-emphasis" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-serif font-bold text-emphasis mb-1">${totalFines}</div>
                <div className="text-xs text-text-muted">To be collected</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-12 gap-6">
            {/* Recent Activity */}
            <div className="col-span-12 lg:col-span-8">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-serif">Recent Transactions</CardTitle>
                      <CardDescription>Latest issue and return activity</CardDescription>
                    </div>
                    <Button variant="outline" size="sm">
                      <BarChart3 className="size-4 mr-2" />
                      View Reports
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {allTransactions.slice(0, 6).map((txn) => (
                      <div
                        key={txn.id}
                        className="flex items-center justify-between p-3 bg-bg-elevated rounded-lg border border-border-default hover:border-brand transition-colors"
                      >
                        <div className="flex-1">
                          <div className="font-semibold text-sm mb-1">{txn.bookTitle}</div>
                          <div className="text-xs text-text-muted">
                            {txn.userName} • {new Date(txn.issueDate).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant={txn.status === 'overdue' ? 'destructive' : 'default'} className={txn.status === 'active' ? 'bg-brand' : ''}>
                            {txn.status}
                          </Badge>
                          {txn.fine > 0 && (
                            <div className="text-sm font-semibold text-emphasis">${txn.fine}</div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif">Managed Users</CardTitle>
                  <CardDescription>Students and members under your supervision</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {managedUsers.slice(0, 5).map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-3 bg-bg-elevated rounded-lg border border-border-default"
                      >
                        <div>
                          <div className="font-semibold text-sm">{user.name}</div>
                          <div className="text-xs text-text-muted">{user.email}</div>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="text-center">
                            <div className="font-semibold text-brand">{user.currentBooks}</div>
                            <div className="text-xs text-text-muted">Books</div>
                          </div>
                          {user.totalFines > 0 && (
                            <div className="text-center">
                              <div className="font-semibold text-emphasis">${user.totalFines}</div>
                              <div className="text-xs text-text-muted">Fines</div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions & Stats */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link to="/admin/books/add" className="block">
                    <Button className="w-full justify-start bg-brand hover:bg-brand/90">
                      <Plus className="size-4 mr-2" />
                      Add New Book
                    </Button>
                  </Link>
                  <Link to="/admin/books" className="block">
                    <Button className="w-full justify-start" variant="outline">
                      <Search className="size-4 mr-2" />
                      Manage Books
                    </Button>
                  </Link>
                  <Button className="w-full justify-start" variant="outline">
                    <Users className="size-4 mr-2" />
                    View All Users
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Activity className="size-4 mr-2" />
                    Transaction Log
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Today's Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-3xl font-serif font-bold text-brand">{todayIssues}</div>
                    <div className="text-sm text-text-muted">Books issued today</div>
                  </div>
                  <div>
                    <div className="text-3xl font-serif font-bold text-semantic-success">
                      {allTransactions.filter(t => 
                        t.returnDate && new Date(t.returnDate).toDateString() === new Date().toDateString()
                      ).length}
                    </div>
                    <div className="text-sm text-text-muted">Books returned today</div>
                  </div>
                  <div>
                    <div className="text-3xl font-serif font-bold text-semantic-warning">
                      {allTransactions.filter(t => t.renewalCount > 0).length}
                    </div>
                    <div className="text-sm text-text-muted">Renewals processed</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-emphasis/30 bg-emphasis/5">
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Overdue Alerts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-serif font-bold text-emphasis mb-2">{overdueCount}</div>
                  <p className="text-sm text-text-subtle mb-4">
                    Books currently overdue requiring immediate attention
                  </p>
                  <Button className="w-full bg-emphasis hover:bg-emphasis/90" size="sm">
                    Send Reminders
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
