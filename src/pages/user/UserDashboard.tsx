import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getCurrentUser } from '@/lib/auth';
import { getActiveTransactionsByUser, getAllBooks, returnBook, renewBook } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { BookOpen, Clock, AlertCircle, Search, QrCode } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate, calculateDaysOverdue } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export function UserDashboard() {
  const { toast } = useToast();
  const currentUser = getCurrentUser();
  const [refreshKey, setRefreshKey] = useState(0);
  const activeTransactions = currentUser ? getActiveTransactionsByUser(currentUser.id) : [];
  const allBooks = getAllBooks();
  const availableBooks = allBooks.filter(b => b.availableQuantity > 0).length;

  const handleReturn = (transactionId: string) => {
    const result = returnBook(transactionId);
    toast({
      title: result.success ? 'Success' : 'Error',
      description: result.message,
      variant: result.success ? 'default' : 'destructive',
    });
    if (result.success) {
      setRefreshKey(prev => prev + 1);
      window.location.reload(); // Force refresh to update data
    }
  };

  const handleRenew = (transactionId: string) => {
    const result = renewBook(transactionId);
    toast({
      title: result.success ? 'Success' : 'Error',
      description: result.message,
      variant: result.success ? 'default' : 'destructive',
    });
    if (result.success) {
      setRefreshKey(prev => prev + 1);
      window.location.reload(); // Force refresh to update data
    }
  };

  const totalFines = activeTransactions.reduce((sum, txn) => sum + txn.fine, 0);
  const overdueCount = activeTransactions.filter(txn => txn.status === 'overdue').length;

  return (
    <div className="min-h-screen flex flex-col bg-bg-base">
      <Navbar />

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-primary mb-2">
              Welcome back, {currentUser?.name}
            </h1>
            <p className="text-text-subtle">Your library dashboard - manage your books and transactions</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Currently Borrowed</CardDescription>
                <CardTitle className="text-3xl font-serif text-brand">{activeTransactions.length}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-text-muted">Out of 5 max allowed</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Total Fines</CardDescription>
                <CardTitle className="text-3xl font-serif text-emphasis">${totalFines}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-text-muted">
                  {totalFines > 0 ? 'Payment due' : 'All clear'}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Overdue Books</CardDescription>
                <CardTitle className="text-3xl font-serif text-semantic-error">{overdueCount}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-text-muted">
                  {overdueCount > 0 ? 'Return soon' : 'None overdue'}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>Available Books</CardDescription>
                <CardTitle className="text-3xl font-serif text-primary">{availableBooks}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-text-muted">Ready to borrow</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-12 gap-6">
            {/* Currently Borrowed Books */}
            <div className="col-span-12 lg:col-span-8">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-serif">My Books</CardTitle>
                      <CardDescription>Currently borrowed items and due dates</CardDescription>
                    </div>
                    <Link to="/user/books">
                      <Button variant="outline" size="sm">
                        <Search className="size-4 mr-2" />
                        Browse Catalog
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  {activeTransactions.length === 0 ? (
                    <div className="text-center py-12">
                      <BookOpen className="size-12 text-text-muted mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No books borrowed yet</h3>
                      <p className="text-text-subtle mb-4">Start exploring our catalog and issue your first book</p>
                      <Link to="/user/books">
                        <Button className="bg-primary hover:bg-primary/90">
                          Browse Books
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {activeTransactions.map((txn) => {
                        const daysOverdue = calculateDaysOverdue(txn.dueDate);
                        const isOverdue = txn.status === 'overdue';
                        
                        return (
                          <div
                            key={txn.id}
                            className={`p-4 border rounded-lg ${
                              isOverdue ? 'border-semantic-error bg-semantic-error/5' : 'border-border-default'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                  <h3 className="font-semibold text-lg">{txn.bookTitle}</h3>
                                  {isOverdue && (
                                    <Badge variant="destructive" className="text-xs">
                                      Overdue
                                    </Badge>
                                  )}
                                </div>
                                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                                  <div className="text-text-muted">
                                    Issued: <span className="text-text-default">{formatDate(txn.issueDate)}</span>
                                  </div>
                                  <div className="text-text-muted">
                                    Due: <span className={isOverdue ? 'text-semantic-error font-semibold' : 'text-text-default'}>
                                      {formatDate(txn.dueDate)}
                                    </span>
                                  </div>
                                  <div className="text-text-muted">
                                    Barcode: <span className="text-text-default font-mono text-xs">{txn.bookBarcode}</span>
                                  </div>
                                  <div className="text-text-muted">
                                    Renewals: <span className="text-text-default">{txn.renewalCount}/2</span>
                                  </div>
                                </div>
                                {isOverdue && (
                                  <div className="mt-2 flex items-center gap-2 text-semantic-error text-sm">
                                    <AlertCircle className="size-4" />
                                    <span>{daysOverdue} days overdue - Fine: ${txn.fine}</span>
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-col gap-2">
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => handleReturn(txn.id)}
                                >
                                  <QrCode className="size-4 mr-2" />
                                  Return
                                </Button>
                                {txn.renewalCount < 2 && !isOverdue && (
                                  <Button 
                                    size="sm" 
                                    variant="ghost"
                                    onClick={() => handleRenew(txn.id)}
                                  >
                                    <Clock className="size-4 mr-2" />
                                    Renew
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions Sidebar */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link to="/user/books" className="block">
                    <Button className="w-full justify-start bg-primary hover:bg-primary/90">
                      <Search className="size-4 mr-2" />
                      Search Books
                    </Button>
                  </Link>
                  <Button className="w-full justify-start" variant="outline">
                    <QrCode className="size-4 mr-2" />
                    Scan Barcode
                  </Button>
                  <Link to="/user/history" className="block">
                    <Button className="w-full justify-start" variant="outline">
                      <Clock className="size-4 mr-2" />
                      Transaction History
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Member Info</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="text-text-muted">Member ID</div>
                      <div className="font-mono text-xs mt-1">{currentUser?.id}</div>
                    </div>
                    <div>
                      <div className="text-text-muted">Barcode</div>
                      <div className="font-mono text-xs mt-1 bg-bg-elevated p-2 rounded border border-border-default">
                        {currentUser?.barcode}
                      </div>
                    </div>
                    <div>
                      <div className="text-text-muted">Email</div>
                      <div className="text-xs mt-1">{currentUser?.email}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {totalFines > 0 && (
                <Card className="border-emphasis">
                  <CardHeader>
                    <CardTitle className="text-xl font-serif text-emphasis">Outstanding Fines</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-serif font-bold text-emphasis mb-3">${totalFines}</div>
                    <p className="text-sm text-text-subtle mb-4">
                      Please pay fines at the library desk or through the payment portal
                    </p>
                    <Button className="w-full bg-emphasis hover:bg-emphasis/90" disabled>
                      Pay Now (Demo)
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
