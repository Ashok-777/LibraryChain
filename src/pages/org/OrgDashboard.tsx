import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackButton } from '@/components/layout/BackButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getCurrentUser } from '@/lib/auth';
import { MOCK_ORGANIZATIONS, MOCK_ADMINS, MOCK_USERS, MOCK_TRANSACTIONS } from '@/constants/mockData';
import { Badge } from '@/components/ui/badge';
import { Users, BookOpen, DollarSign, Activity, TrendingUp, Clock } from 'lucide-react';

export function OrgDashboard() {
  const currentUser = getCurrentUser();
  const org = MOCK_ORGANIZATIONS.find(o => o.id === currentUser?.id);

  const totalAdmins = MOCK_ADMINS.filter(a => a.organizationId === org?.id).length;
  const totalUsers = MOCK_USERS.filter(u => u.organizationId === org?.id).length;
  const activeTransactions = MOCK_TRANSACTIONS.filter(t => t.status === 'active' || t.status === 'overdue').length;
  const totalFines = MOCK_USERS.reduce((sum, u) => sum + u.totalFines, 0);

  const todayTransactions = MOCK_TRANSACTIONS.filter(txn => {
    const txnDate = new Date(txn.issueDate);
    const today = new Date();
    return txnDate.toDateString() === today.toDateString();
  }).length;

  return (
    <div className="min-h-screen flex flex-col bg-bg-base">
      <Navbar />

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <BackButton fallbackPath="/org/dashboard" />
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl font-serif font-bold text-primary">{org?.name}</h1>
              <Badge className="bg-primary">{org?.type}</Badge>
            </div>
            <p className="text-text-subtle">Organization-level dashboard and analytics</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="border-2 hover:border-brand transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardDescription>Total Admins</CardDescription>
                  <Users className="size-5 text-brand" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-serif font-bold text-brand mb-1">{totalAdmins}</div>
                <div className="text-xs text-text-muted">Active library admins</div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-brand transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardDescription>Total Users</CardDescription>
                  <Users className="size-5 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-serif font-bold text-primary mb-1">{totalUsers}</div>
                <div className="text-xs text-text-muted">Registered members</div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-brand transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardDescription>Books Cataloged</CardDescription>
                  <BookOpen className="size-5 text-brand" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-serif font-bold text-brand mb-1">{org?.totalBooks}</div>
                <div className="text-xs text-text-muted">Total inventory</div>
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
                <div className="text-xs text-text-muted">Outstanding payments</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-12 gap-6">
            {/* Real-Time Metrics */}
            <div className="col-span-12 lg:col-span-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-serif">Real-Time Operations</CardTitle>
                  <CardDescription>Live system activity and performance metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="p-4 bg-bg-elevated rounded-lg border border-border-default">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="size-10 bg-brand/10 rounded-lg flex items-center justify-center">
                          <Activity className="size-5 text-brand" />
                        </div>
                        <div>
                          <div className="text-sm text-text-muted">Today</div>
                          <div className="text-2xl font-serif font-bold text-brand">{todayTransactions}</div>
                        </div>
                      </div>
                      <div className="text-xs text-text-muted">Books issued today</div>
                    </div>

                    <div className="p-4 bg-bg-elevated rounded-lg border border-border-default">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Clock className="size-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm text-text-muted">Active</div>
                          <div className="text-2xl font-serif font-bold text-primary">{activeTransactions}</div>
                        </div>
                      </div>
                      <div className="text-xs text-text-muted">Currently borrowed</div>
                    </div>

                    <div className="p-4 bg-bg-elevated rounded-lg border border-border-default">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="size-10 bg-semantic-success/10 rounded-lg flex items-center justify-center">
                          <TrendingUp className="size-5 text-semantic-success" />
                        </div>
                        <div>
                          <div className="text-sm text-text-muted">Rate</div>
                          <div className="text-2xl font-serif font-bold text-semantic-success">94%</div>
                        </div>
                      </div>
                      <div className="text-xs text-text-muted">On-time returns</div>
                    </div>
                  </div>

                  <div className="border-t border-border-default pt-6">
                    <h3 className="font-semibold mb-4">Recent Admin Activity</h3>
                    <div className="space-y-3">
                      {MOCK_ADMINS.slice(0, 3).map((admin) => (
                        <div key={admin.id} className="flex items-center justify-between p-3 bg-bg-elevated rounded-lg">
                          <div>
                            <div className="font-semibold text-sm">{admin.name}</div>
                            <div className="text-xs text-text-muted">{admin.department}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-semibold text-brand">{admin.managedUsers}</div>
                            <div className="text-xs text-text-muted">Users managed</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Organization Info */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Organization Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <div className="text-text-muted mb-1">Organization ID</div>
                    <div className="font-mono text-xs bg-bg-elevated p-2 rounded">{org?.id}</div>
                  </div>
                  <div>
                    <div className="text-text-muted mb-1">Barcode</div>
                    <div className="font-mono text-xs bg-bg-elevated p-2 rounded border border-border-default">
                      {org?.barcode}
                    </div>
                  </div>
                  <div>
                    <div className="text-text-muted mb-1">Address</div>
                    <div>{org?.address}</div>
                  </div>
                  <div>
                    <div className="text-text-muted mb-1">Contact Email</div>
                    <div className="text-xs">{org?.contactEmail}</div>
                  </div>
                  <div>
                    <div className="text-text-muted mb-1">Contact Phone</div>
                    <div>{org?.contactPhone}</div>
                  </div>
                  <div>
                    <div className="text-text-muted mb-1">Established</div>
                    <div>{new Date(org?.establishedDate || '').getFullYear()}</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-brand/30 bg-brand/5">
                <CardHeader>
                  <CardTitle className="text-xl font-serif">System Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-muted">Blockchain</span>
                    <Badge className="bg-semantic-success">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-muted">Database</span>
                    <Badge className="bg-semantic-success">Operational</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-muted">AI Chatbot</span>
                    <Badge className="bg-semantic-success">Online</Badge>
                  </div>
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
