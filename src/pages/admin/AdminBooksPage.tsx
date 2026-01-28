import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackButton } from '@/components/layout/BackButton';
import { useToast } from '@/hooks/use-toast';
import { deleteBook } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getAllBooks } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Search, Plus, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Book } from '@/types';

export function AdminBooksPage() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const allBooks = getAllBooks();

  const handleDeleteBook = (bookId: string, bookTitle: string) => {
    if (!confirm(`Are you sure you want to delete "${bookTitle}"?`)) {
      return;
    }

    const result = deleteBook(bookId);
    toast({
      title: result.success ? 'Success' : 'Error',
      description: result.message,
      variant: result.success ? 'default' : 'destructive',
    });

    if (result.success) {
      window.location.reload();
    }
  };

  const filteredBooks = allBooks.filter((book) =>
    searchQuery === '' ||
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-bg-base">
      <Navbar />

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <BackButton fallbackPath="/admin/dashboard" />
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-serif font-bold text-primary mb-2">Manage Books</h1>
              <p className="text-text-subtle">Add, edit, and organize library catalog</p>
            </div>
            <Link to="/admin/books/add">
              <Button className="bg-brand hover:bg-brand/90">
                <Plus className="size-4 mr-2" />
                Add New Book
              </Button>
            </Link>
          </div>

          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-text-muted" />
                <Input
                  placeholder="Search books by title, author, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="mt-4 text-sm text-text-muted">
                Found <span className="font-semibold text-text-default">{filteredBooks.length}</span> books
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {filteredBooks.map((book) => (
              <BookRow key={book.id} book={book} onDelete={handleDeleteBook} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function BookRow({ book, onDelete }: { book: Book; onDelete: (id: string, title: string) => void }) {
  const isAvailable = book.availableQuantity > 0;

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-12 md:col-span-4">
              <h3 className="font-semibold text-lg mb-1">{book.title}</h3>
              <p className="text-sm text-text-subtle">{book.author}</p>
            </div>

            <div className="col-span-6 md:col-span-2">
              <Badge variant="outline">{book.category}</Badge>
            </div>

            <div className="col-span-6 md:col-span-2 text-sm">
              <div className="text-text-muted">Location</div>
              <div className="font-mono text-xs">{book.section} / {book.rack}</div>
            </div>

            <div className="col-span-6 md:col-span-2 text-sm">
              <div className="text-text-muted">Quantity</div>
              <div className="font-semibold tabular-nums">
                <span className={isAvailable ? 'text-brand' : 'text-semantic-error'}>
                  {book.availableQuantity}
                </span>
                <span className="text-text-muted"> / {book.totalQuantity}</span>
              </div>
            </div>

            <div className="col-span-6 md:col-span-2 text-sm">
              <div className="text-text-muted">ISBN</div>
              <div className="font-mono text-xs">{book.isbn}</div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => onDelete(book.id, book.title)}
              className="text-semantic-error hover:text-semantic-error hover:bg-semantic-error/10"
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
