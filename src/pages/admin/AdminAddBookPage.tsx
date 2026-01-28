import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackButton } from '@/components/layout/BackButton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { BOOK_CATEGORIES } from '@/constants/config';
import { addBook } from '@/lib/api';
import { generateBarcode } from '@/lib/utils';
import { ArrowLeft, Save } from 'lucide-react';
import type { Book } from '@/types';

export function AdminAddBookPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    section: '',
    rack: '',
    publisher: '',
    publishedYear: new Date().getFullYear(),
    edition: '',
    totalQuantity: 1,
    language: 'English',
    pages: 0,
    description: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 800));

    const newBook: Book = {
      id: `BK${String(Date.now()).slice(-6)}`,
      barcode: generateBarcode(),
      ...formData,
      availableQuantity: formData.totalQuantity,
    };

    addBook(newBook);

    toast({
      title: 'Book Added Successfully',
      description: `${formData.title} has been added to the catalog.`,
    });

    setIsLoading(false);
    navigate('/admin/books');
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg-base">
      <Navbar />

      <main className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <BackButton fallbackPath="/admin/books" />
          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-primary mb-2">Add New Book</h1>
            <p className="text-text-subtle">Enter book details to add to library catalog</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Book Information</CardTitle>
              <CardDescription>Fill in all required fields marked with *</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <Label htmlFor="title">Book Title *</Label>
                    <Input
                      id="title"
                      placeholder="Enter book title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="author">Author *</Label>
                    <Input
                      id="author"
                      placeholder="Author name"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="isbn">ISBN *</Label>
                    <Input
                      id="isbn"
                      placeholder="978-XXXXXXXXXX"
                      value={formData.isbn}
                      onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })} required>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {BOOK_CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="language">Language</Label>
                    <Input
                      id="language"
                      value={formData.language}
                      onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="section">Section *</Label>
                    <Input
                      id="section"
                      placeholder="A-3"
                      value={formData.section}
                      onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="rack">Rack *</Label>
                    <Input
                      id="rack"
                      placeholder="R-12"
                      value={formData.rack}
                      onChange={(e) => setFormData({ ...formData, rack: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="publisher">Publisher *</Label>
                    <Input
                      id="publisher"
                      placeholder="Publisher name"
                      value={formData.publisher}
                      onChange={(e) => setFormData({ ...formData, publisher: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="publishedYear">Published Year *</Label>
                    <Input
                      id="publishedYear"
                      type="number"
                      min="1800"
                      max={new Date().getFullYear()}
                      value={formData.publishedYear}
                      onChange={(e) => setFormData({ ...formData, publishedYear: parseInt(e.target.value) })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="edition">Edition *</Label>
                    <Input
                      id="edition"
                      placeholder="1st, 2nd, etc."
                      value={formData.edition}
                      onChange={(e) => setFormData({ ...formData, edition: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="pages">Total Pages *</Label>
                    <Input
                      id="pages"
                      type="number"
                      min="1"
                      value={formData.pages}
                      onChange={(e) => setFormData({ ...formData, pages: parseInt(e.target.value) })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="totalQuantity">Total Quantity *</Label>
                    <Input
                      id="totalQuantity"
                      type="number"
                      min="1"
                      value={formData.totalQuantity}
                      onChange={(e) => setFormData({ ...formData, totalQuantity: parseInt(e.target.value) })}
                      required
                    />
                  </div>

                  <div className="col-span-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Brief description of the book"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    className="bg-brand hover:bg-brand/90"
                    disabled={isLoading}
                  >
                    <Save className="size-4 mr-2" />
                    {isLoading ? 'Adding Book...' : 'Add Book to Catalog'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate('/admin/books')}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
