import React from "react";
import { useListInquiries, getListInquiriesQueryKey, useGetStats, getGetStatsQueryKey } from "@workspace/api-client-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Inbox, LayoutDashboard, Database } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Admin() {
  const { data: stats } = useGetStats({
    query: { queryKey: getGetStatsQueryKey() }
  });

  const { data: inquiries, isLoading: inquiriesLoading } = useListInquiries({
    query: { queryKey: getListInquiriesQueryKey() }
  });

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <LayoutDashboard className="w-8 h-8 text-primary" />
              Admin Dashboard
            </h1>
            <p className="text-gray-500 mt-1">Manage inquiries and view system stats.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-gray-200 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{stats?.totalProducts || 0}</div>
            </CardContent>
          </Card>
          <Card className="border-gray-200 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{stats?.totalCategories || 0}</div>
            </CardContent>
          </Card>
          <Card className="border-gray-200 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Inquiries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{stats?.totalInquiries || 0}</div>
            </CardContent>
          </Card>
          <Card className="border-gray-200 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Export Countries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{stats?.exportCountries || 0}</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="inquiries" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="inquiries" className="flex items-center gap-2">
              <Inbox className="w-4 h-4" /> Inquiries
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="inquiries">
            <Card className="border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle>Recent Inquiries</CardTitle>
              </CardHeader>
              <CardContent>
                {inquiriesLoading ? (
                  <div className="text-center py-12 text-gray-500">Loading inquiries...</div>
                ) : inquiries?.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">No inquiries found.</div>
                ) : (
                  <div className="rounded-md border border-gray-100 overflow-hidden">
                    <Table>
                      <TableHeader className="bg-gray-50">
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Contact</TableHead>
                          <TableHead>Country</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Message</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {inquiries?.map((inq) => (
                          <TableRow key={inq.id}>
                            <TableCell className="font-medium text-xs whitespace-nowrap">
                              {new Date(inq.createdAt).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <div className="font-semibold text-gray-900">{inq.name}</div>
                              {inq.company && <div className="text-xs text-gray-500">{inq.company}</div>}
                            </TableCell>
                            <TableCell>
                              <div className="text-sm">{inq.email}</div>
                              <div className="text-xs text-gray-500">{inq.phone}</div>
                            </TableCell>
                            <TableCell>{inq.country}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="capitalize">
                                {inq.inquiryType}
                              </Badge>
                            </TableCell>
                            <TableCell className="max-w-xs truncate" title={inq.message}>
                              {inq.message}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

      </div>
    </div>
  );
}
