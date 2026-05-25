import React, { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateInquiry, useGetProduct, getGetProductQueryKey, InquiryInputInquiryType } from "@workspace/api-client-react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const inquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  country: z.string().min(2, "Country is required"),
  inquiryType: z.nativeEnum(InquiryInputInquiryType),
  message: z.string().min(10, "Message must be at least 10 characters"),
  productIds: z.array(z.number()).optional(),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

export default function Contact() {
  const { toast } = useToast();
  const searchParams = new URLSearchParams(window.location.search);
  const productIdParam = searchParams.get("product");
  const productId = productIdParam ? parseInt(productIdParam) : null;
  const [isSubmitted, setIsSubmitted] = useState(false);

  // If productId is in URL, fetch product details to prefill message
  const { data: product } = useGetProduct(productId || 0, {
    query: {
      enabled: !!productId,
      queryKey: getGetProductQueryKey(productId || 0)
    }
  });

  const createInquiry = useCreateInquiry();

  const form = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      country: "",
      inquiryType: productId ? InquiryInputInquiryType.product : InquiryInputInquiryType.general,
      message: "",
      productIds: productId ? [productId] : undefined,
    },
  });

  // Update message when product loads
  useEffect(() => {
    if (product && !form.getValues("message")) {
      form.setValue("message", `Hello, I am interested in exporting ${product.name} (${product.composition}). Please provide MOQ, shipping details, and best export price.`);
    }
  }, [product, form]);

  const onSubmit = (data: InquiryFormValues) => {
    createInquiry.mutate({ data }, {
      onSuccess: () => {
        setIsSubmitted(true);
        form.reset();
      },
      onError: () => {
        toast({
          title: "Submission Failed",
          description: "There was an error sending your inquiry. Please try again or contact us directly.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-24">
      
      {/* PAGE HEADER */}
      <div className="bg-primary py-16 border-b border-primary/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact & Inquiries</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Connect with our export team for pricing, dossiers, and distributorship opportunities.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* CONTACT INFO */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Corporate Office</h3>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Address</h4>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                    F 51 & 52 Vardhman City Plaza,<br/>
                    Dawa Bazar, Hamidia Road,<br/>
                    Bhopal (M.P) - 462001, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Direct Lines</h4>
                  <p className="text-sm text-gray-500 mt-1 flex flex-col gap-1">
                    <a href="tel:+919795216788" className="hover:text-primary transition-colors">+91 9795216788 (Export Dept)</a>
                    <a href="tel:+919935328730" className="hover:text-primary transition-colors">+91 9935328730</a>
                    <a href="tel:+912269718861" className="hover:text-primary transition-colors">+91 2269718861</a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Email</h4>
                  <p className="text-sm text-gray-500 mt-1 flex flex-col gap-1">
                    <a href="mailto:info@eustomalab.com" className="hover:text-primary transition-colors">info@eustomalab.com</a>
                    <a href="mailto:enquiry@eustomalab.com" className="hover:text-primary transition-colors">enquiry@eustomalab.com</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#25D366]/10 border border-[#25D366]/20 p-8 rounded-2xl text-center">
            <h3 className="font-bold text-[#128C7E] mb-2 text-lg">Instant WhatsApp Support</h3>
            <p className="text-sm text-[#128C7E]/80 mb-6">Chat directly with our export managers for quick replies.</p>
            <a 
              href="https://wa.me/919795216788?text=Hello%20Eustoma%20Pharma,%20I%20would%20like%20to%20know%20more%20about%20your%20export%20products."
              target="_blank" 
              rel="noreferrer"
            >
              <Button className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-[#25D366]/20 h-12">
                <Phone className="w-5 h-5 mr-2" />
                Chat on WhatsApp
              </Button>
            </a>
          </div>
        </div>

        {/* INQUIRY FORM */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 md:p-12 rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/40">
            {isSubmitted ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Inquiry Received!</h3>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">
                  Thank you for contacting Eustoma Pharma. Our export team will review your requirements and get back to you within 24 hours.
                </p>
                <Button onClick={() => setIsSubmitted(false)} variant="outline">
                  Submit Another Inquiry
                </Button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900">Send an Inquiry</h2>
                  <p className="text-gray-500 mt-2">Fill out the form below and we will contact you shortly.</p>
                  {product && (
                    <div className="mt-4 bg-primary/5 border border-primary/20 rounded-lg p-4 flex items-center gap-4">
                      <div className="flex-grow">
                        <div className="text-xs font-bold text-primary uppercase mb-1">Inquiring About</div>
                        <div className="font-bold text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-500">{product.composition}</div>
                      </div>
                    </div>
                  )}
                </div>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold text-gray-700">Full Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" className="bg-gray-50 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold text-gray-700">Email Address *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="john@company.com" className="bg-gray-50 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold text-gray-700">Company Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your Pharma Ltd." className="bg-gray-50 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold text-gray-700">Country *</FormLabel>
                            <FormControl>
                              <Input placeholder="E.g. United States, UAE" className="bg-gray-50 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold text-gray-700">Phone / WhatsApp</FormLabel>
                            <FormControl>
                              <Input placeholder="+1 234 567 8900" className="bg-gray-50 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="inquiryType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-semibold text-gray-700">Inquiry Type *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-gray-50 h-12">
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="general">General Inquiry</SelectItem>
                                <SelectItem value="product">Product Specific</SelectItem>
                                <SelectItem value="export">Export/Distributorship</SelectItem>
                                <SelectItem value="rfq">Request For Quote (RFQ)</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-semibold text-gray-700">Your Requirements *</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Please specify quantities, target market, or specific product requirements..." 
                              className="bg-gray-50 min-h-[150px] resize-none" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-white shadow-lg"
                      disabled={createInquiry.isPending}
                    >
                      {createInquiry.isPending ? (
                        "Sending..."
                      ) : (
                        <>
                          Submit Inquiry <Send className="w-5 h-5 ml-2" />
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
