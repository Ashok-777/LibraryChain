import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackButton } from '@/components/layout/BackButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getCurrentUser } from '@/lib/auth';
import { getTransactionsByUser } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { formatDateTime, truncateHash } from '@/lib/utils';
import { ExternalLink, CheckCircle2, Clock, RotateCcw } from 'lucide-react';
import emptyStateImage from '@/assets/blockchain-empty.jpg';

export function UserHistoryPage() {
  const currentUser = getCurrentUser();
  const transactions = currentUser ? getTransactionsByUser(currentUser.id) : [];
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime()
  );

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'issue':
        return <CheckCircle2 className="size-4" />;
      case 'return':
        return <CheckCircle2 className="size-4" />;
      case 'renew':
        return <RotateCcw className="size-4" />;
      default:
        return <Clock className="size-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-brand">Active</Badge>;
      case 'completed':
        return <Badge variant="secondary">Completed</Badge>;
      case 'overdue':
        return <Badge variant="destructive">Overdue</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg-base">
      <Navbar />

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <BackButton fallbackPath="/user/dashboard" />
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-primary mb-2">Transaction History</h1>
            <p className="text-text-subtle">All your library transactions verified on blockchain</p>
          </div>

          <div className="grid grid-cols-12 gap-6">
            {/* Transactions List */}
            <div className="col-span-12 lg:col-span-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-serif">Blockchain-Verified Transactions</CardTitle>
                  <CardDescription>
                    Every transaction is recorded on the blockchain for transparency and security
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {sortedTransactions.length === 0 ? (
                    <div className="text-center py-12">
                      <img
                        src={emptyStateImage}
                        alt="No transactions"
                        className="w-48 h-48 mx-auto mb-4 rounded-lg object-cover opacity-80"
                      />
                      <h3 className="text-lg font-semibold mb-2">No transaction history yet</h3>
                      <p className="text-text-subtle">
                        Start borrowing books to see your blockchain-verified transaction records
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {sortedTransactions.map((txn) => (
                        <div
                          key={txn.id}
                          className="p-4 border border-border-default rounded-lg hover:border-brand transition-colors"
                        >
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-semibold text-lg">{txn.bookTitle}</h3>
                                {getStatusBadge(txn.status)}
                              </div>
                              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                                <div className="text-text-muted">
                                  Type:{' '}
                                  <span className="text-text-default capitalize inline-flex items-center gap-1">
                                    {getTypeIcon(txn.type)}
                                    {txn.type}
                                  </span>
                                </div>
                                <div className="text-text-muted">
                                  Issued: <span className="text-text-default">{formatDateTime(txn.issueDate)}</span>
                                </div>
                                <div className="text-text-muted">
                                  Due: <span className="text-text-default">{formatDateTime(txn.dueDate)}</span>
                                </div>
                                {txn.returnDate && (
                                  <div className="text-text-muted">
                                    Returned:{' '}
                                    <span className="text-text-default">{formatDateTime(txn.returnDate)}</span>
                                  </div>
                                )}
                                <div className="text-text-muted">
                                  Renewals: <span className="text-text-default">{txn.renewalCount}</span>
                                </div>
                                {txn.fine > 0 && (
                                  <div className="text-text-muted">
                                    Fine: <span className="text-emphasis font-semibold">${txn.fine}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Blockchain Info */}
                          <div className="pt-3 border-t border-border-default bg-brand/5 -mx-4 -mb-4 p-4 rounded-b-lg">
                            <div className="flex items-center justify-between text-xs">
                              <div className="flex items-center gap-4">
                                <div>
                                  <span className="text-text-muted">Block: </span>
                                  <span className="font-mono text-brand">#{txn.blockNumber}</span>
                                </div>
                                <div>
                                  <span className="text-text-muted">Hash: </span>
                                  <span className="font-mono text-brand">{truncateHash(txn.blockchainHash)}</span>
                                </div>
                              </div>
                              <a
                                href={`#/blockchain/${txn.blockchainHash}`}
                                className="flex items-center gap-1 text-brand hover:underline"
                              >
                                View on blockchain
                                <ExternalLink className="size-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Stats Sidebar */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-3xl font-serif font-bold text-brand">{transactions.length}</div>
                    <div className="text-sm text-text-muted">Total Transactions</div>
                  </div>
                  <div>
                    <div className="text-3xl font-serif font-bold text-primary">
                      {transactions.filter((t) => t.status === 'active').length}
                    </div>
                    <div className="text-sm text-text-muted">Currently Active</div>
                  </div>
                  <div>
                    <div className="text-3xl font-serif font-bold text-semantic-success">
                      {transactions.filter((t) => t.status === 'completed').length}
                    </div>
                    <div className="text-sm text-text-muted">Completed</div>
                  </div>
                  <div>
                    <div className="text-3xl font-serif font-bold text-semantic-error">
                      {transactions.filter((t) => t.status === 'overdue').length}
                    </div>
                    <div className="text-sm text-text-muted">Overdue</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-brand/30 bg-brand/5">
                <CardHeader>
                  <CardTitle className="text-xl font-serif">Blockchain Verified</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-text-subtle mb-4">
                    All transactions are secured using blockchain technology, ensuring complete transparency and
                    immutability of your library records.
                  </p>
                  <div className="flex items-center gap-2 text-xs text-brand font-semibold">
                    <CheckCircle2 className="size-4" />
                    <span>100% Verified Records</span>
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
