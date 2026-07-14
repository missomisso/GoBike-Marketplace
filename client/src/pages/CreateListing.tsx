import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Footer from "@/components/Footer";
import ObjectUploader from "@/components/ObjectUploader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertListingSchema } from "@shared/schema";
import { X } from "lucide-react";

const formSchema = insertListingSchema.extend({
  images: z.string().array().min(1, "At least one image is required"),
  price: z.coerce.number().min(1, "Price must be greater than 0"),
  year: z.coerce.number().min(1900).max(new Date().getFullYear() + 1).optional().or(z.literal("")),
});

type FormData = z.infer<typeof formSchema>;

export default function CreateListing() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      category: "",
      condition: "",
      brand: "",
      model: "",
      year: "" as any,
      size: "",
      location: "",
      images: [],
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const payload = {
        ...data,
        year: data.year ? Number(data.year) : undefined,
      };
      const res = await apiRequest("POST", "/api/listings", payload);
      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your listing has been created.",
      });
      setLocation("/");
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create listing",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    createMutation.mutate(data);
  };

  const handleImageUpload = (objectPath: string) => {
    const currentImages = form.getValues("images");
    form.setValue("images", [...currentImages, objectPath]);
  };

  const removeImage = (index: number) => {
    const currentImages = form.getValues("images");
    form.setValue("images", currentImages.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 bg-muted/30 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8">
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="text-4xl font-bold" data-testid="text-create-title">
                  Sell Your Bike
                </h1>
                <p className="text-lg text-muted-foreground mt-2" data-testid="text-create-description">
                  Fill in the details below to list your bicycle
                </p>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Trek Domane SL 6" {...field} data-testid="input-title" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe your bike's condition, features, and any upgrades..." 
                            {...field} 
                            data-testid="input-description"
                            rows={4}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Price (SGD)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="1500" {...field} data-testid="input-price" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-category">
                                <SelectValue placeholder="Select category" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="mtb">Mountain Bike</SelectItem>
                              <SelectItem value="road">Road Bike</SelectItem>
                              <SelectItem value="gravel">Gravel Bike</SelectItem>
                              <SelectItem value="foldie">Folding Bike</SelectItem>
                              <SelectItem value="ebike">Electric Bike</SelectItem>
                              <SelectItem value="city">City Bike</SelectItem>
                              <SelectItem value="kids">Kids Bike</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="condition"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Condition</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-condition">
                                <SelectValue placeholder="Select condition" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="new">New</SelectItem>
                              <SelectItem value="almost new">Almost new</SelectItem>
                              <SelectItem value="good">Good</SelectItem>
                              <SelectItem value="fair">Fair</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="brand"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Brand (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Trek, Specialized" {...field} value={field.value || ""} data-testid="input-brand" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="model"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Model (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Domane SL 6" {...field} value={field.value || ""} data-testid="input-model" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="year"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Year (Optional)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="2023" {...field} data-testid="input-year" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="size"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Size (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., 56cm, L" {...field} value={field.value || ""} data-testid="input-size" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Location</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., San Francisco, CA" {...field} data-testid="input-location" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-3">
                    <FormLabel>Images</FormLabel>
                    <p className="text-sm text-muted-foreground">
                      Upload photos of your bike (max 5MB each)
                    </p>
                    
                    <ObjectUploader
                      onUploadComplete={handleImageUpload}
                      maxSizeMB={5}
                      acceptedTypes={["image/jpeg", "image/png", "image/webp"]}
                    />
                    
                    {form.formState.errors.images && (
                      <p className="text-sm font-medium text-destructive">{form.formState.errors.images.message}</p>
                    )}
                    
                    {form.watch("images").length > 0 && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium">Uploaded Images ({form.watch("images").length})</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {form.watch("images").map((path, index) => (
                            <div key={index} className="relative group">
                              <img
                                src={path}
                                alt={`Bike ${index + 1}`}
                                className="w-full h-24 object-cover rounded-md border"
                                data-testid={`img-uploaded-${index}`}
                              />
                              <Button
                                type="button"
                                variant="destructive"
                                size="icon"
                                className="absolute top-1 right-1 h-6 w-6"
                                onClick={() => removeImage(index)}
                                data-testid={`button-remove-image-${index}`}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full" 
                    disabled={createMutation.isPending}
                    data-testid="button-submit"
                  >
                    {createMutation.isPending ? "Creating..." : "Create Listing"}
                  </Button>
                </form>
              </Form>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
