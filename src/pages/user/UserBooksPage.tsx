import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackButton } from '@/components/layout/BackButton';
import { getCurrentUser } from '@/lib/auth';
import { issueBook } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getAllBooks } from '@/lib/api';
import { Search, BookOpen, MapPin, Tag, Calendar, Check, X } from 'lucide-react';
import { BOOK_CATEGORIES } from '@/constants/config';
import type { Book } from '@/types';
import { Link } from 'react-router-dom';

export function UserBooksPage() {
  const { toast } = useToast();
  const currentUser = getCurrentUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const allBooks = getAllBooks();

  const handleIssueBook = (bookId: string) => {
    if (!currentUser) {
      toast({
        title: 'Error',
        description: 'Please login to issue books',
        variant: 'destructive',
      });
      return;
    }

    const result = issueBook(currentUser.id, currentUser.name, bookId);
    toast({
      title: result.success ? 'Success' : 'Error',
      description: result.message,
      variant: result.success ? 'default' : 'destructive',
    });

    if (result.success) {
      window.location.reload(); // Refresh to update availability
    }
  };

  const filteredBooks = allBooks.filter((book) => {
    const matchesSearch =
      searchQuery === '' ||
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery);

    const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen flex flex-col bg-bg-base">
      <Navbar />

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <BackButton fallbackPath="/user/dashboard" />
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-primary mb-2">Browse Books</h1>
            <p className="text-text-subtle">Search and discover books from our complete catalog</p>
          </div>

          {/* Search and Filters */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-text-muted" />
                    <Input
                      placeholder="Search by title, author, or ISBN..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {BOOK_CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm">
                <div className="text-text-muted">
                  Found <span className="font-semibold text-text-default">{filteredBooks.length}</span> books
                </div>
                {(searchQuery || selectedCategory !== 'all') && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                  >
                    Clear filters
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Books Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} onIssue={handleIssueBook} />
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <Card>
              <CardContent className="py-16 text-center">
                <BookOpen className="size-16 text-text-muted mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No books found</h3>
                <p className="text-text-subtle mb-4">Try adjusting your search or filters</p>
                <Button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                >
                  Clear all filters
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function BookCard({ book, onIssue }: { book: Book; onIssue: (bookId: string) => void }) {
  const isAvailable = book.availableQuantity > 0;

  return (
    <Card className="hover:shadow-lg transition-shadow border-2 hover:border-brand">
      <CardHeader>
        <div className="flex items-start justify-between gap-2 mb-2">
          <Badge variant={isAvailable ? 'default' : 'secondary'} className={isAvailable ? 'bg-brand' : ''}>
            {isAvailable ? (
              <>
                <Check className="size-3 mr-1" />
                {book.availableQuantity} Available
              </>
            ) : (
              <>
                <X className="size-3 mr-1" />
                Not Available
              </>
            )}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {book.category}
          </Badge>
        </div>
        <CardTitle className="text-xl font-serif line-clamp-2">{book.title}</CardTitle>
        <CardDescription className="text-base">{book.author}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-sm text-text-subtle">
            <MapPin className="size-4 flex-shrink-0" />
            <span>
              Section {book.section}, Rack {book.rack}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-subtle">
            <Tag className="size-4 flex-shrink-0" />
            <span className="font-mono text-xs">{book.barcode}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-subtle">
            <Calendar className="size-4 flex-shrink-0" />
            <span>
              {book.publishedYear} • {book.edition} Edition
            </span>
          </div>
        </div>

        <p className="text-sm text-text-subtle line-clamp-2 mb-4">{book.description}</p>

        <div className="flex gap-2">
          <Button 
            size="sm" 
            className="flex-1 bg-brand hover:bg-brand/90" 
            disabled={!isAvailable}
            onClick={() => onIssue(book.id)}
          >
            {isAvailable ? 'Issue Book' : 'Not Available'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
