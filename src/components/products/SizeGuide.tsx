'use client';

import { useState } from 'react';
import { Ruler } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { sizeChart } from '@/data/products';

interface SizeGuideProps {
    category?: string;
}

export function SizeGuide({ category }: SizeGuideProps) {
    const [open, setOpen] = useState(false);

    // Determine default tab based on product category
    const defaultTab = category?.includes('men') ? 'men' :
        category?.includes('saree') ? 'saree' : 'women';

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-amber-700 hover:text-amber-800 gap-1">
                    <Ruler className="h-4 w-4" />
                    Size Guide
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-serif">Size Guide</DialogTitle>
                </DialogHeader>

                <Tabs defaultValue={defaultTab} className="mt-4">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="women">Women</TabsTrigger>
                        <TabsTrigger value="men">Men</TabsTrigger>
                        <TabsTrigger value="saree">Saree</TabsTrigger>
                    </TabsList>

                    <TabsContent value="women" className="mt-4">
                        <div className="rounded-lg border overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-amber-50">
                                        <TableHead className="font-semibold">Size</TableHead>
                                        <TableHead className="font-semibold">Bust (inches)</TableHead>
                                        <TableHead className="font-semibold">Waist (inches)</TableHead>
                                        <TableHead className="font-semibold">Hip (inches)</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {sizeChart.women.map((row) => (
                                        <TableRow key={row.size}>
                                            <TableCell className="font-medium">{row.size}</TableCell>
                                            <TableCell>{row.bust}</TableCell>
                                            <TableCell>{row.waist}</TableCell>
                                            <TableCell>{row.hip}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                        <p className="text-sm text-gray-500 mt-4">
                            * Measurements are in inches. For the best fit, please take your measurements and compare with the chart.
                        </p>
                    </TabsContent>

                    <TabsContent value="men" className="mt-4">
                        <div className="rounded-lg border overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-amber-50">
                                        <TableHead className="font-semibold">Size</TableHead>
                                        <TableHead className="font-semibold">Chest (inches)</TableHead>
                                        <TableHead className="font-semibold">Waist (inches)</TableHead>
                                        <TableHead className="font-semibold">Length (inches)</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {sizeChart.men.map((row) => (
                                        <TableRow key={row.size}>
                                            <TableCell className="font-medium">{row.size}</TableCell>
                                            <TableCell>{row.chest}</TableCell>
                                            <TableCell>{row.waist}</TableCell>
                                            <TableCell>{row.length}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                        <p className="text-sm text-gray-500 mt-4">
                            * For kurtas, measure around the fullest part of your chest. Length is measured from shoulder to hem.
                        </p>
                    </TabsContent>

                    <TabsContent value="saree" className="mt-4">
                        <div className="rounded-lg border overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-amber-50">
                                        <TableHead className="font-semibold">Size</TableHead>
                                        <TableHead className="font-semibold">Saree Length</TableHead>
                                        <TableHead className="font-semibold">Blouse Piece</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {sizeChart.saree.map((row) => (
                                        <TableRow key={row.size}>
                                            <TableCell className="font-medium">{row.size}</TableCell>
                                            <TableCell>{row.length}</TableCell>
                                            <TableCell>{row.blouse}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                        <p className="text-sm text-gray-500 mt-4">
                            * All our sarees come with an unstitched blouse piece. Custom blouse stitching available at additional cost.
                        </p>
                    </TabsContent>
                </Tabs>

                <div className="mt-6 p-4 bg-amber-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">How to Measure</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                        <li>• <strong>Bust:</strong> Measure around the fullest part of your bust</li>
                        <li>• <strong>Waist:</strong> Measure around your natural waistline</li>
                        <li>• <strong>Hip:</strong> Measure around the fullest part of your hips</li>
                    </ul>
                </div>
            </DialogContent>
        </Dialog>
    );
}
