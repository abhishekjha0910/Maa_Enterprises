import { useAdmin, Order } from "@/context/AdminContext";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";

const AdminOrders = () => {
    const { orders, updateOrderStatus } = useAdmin();

    const getStatusColor = (status: Order["status"]) => {
        switch (status) {
            case "Delivered": return "bg-green-100 text-green-800 hover:bg-green-200 border-none";
            case "Processing": return "bg-blue-100 text-blue-800 hover:bg-blue-200 border-none";
            case "Shipped": return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-none";
            default: return "bg-gray-100 text-gray-800 border-none";
        }
    };

    return (
        <div>
            <h2 className="text-xl font-light mb-6">Recent Orders</h2>
            <div className="border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Total</TableHead>
                            <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.map((order) => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.id}</TableCell>
                                <TableCell>{order.date}</TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span>{order.customerName}</span>
                                        <span className="text-xs text-muted-foreground">{order.items.length} items</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge className={`${getStatusColor(order.status)} font-normal`}>
                                        {order.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">{order.total}</TableCell>
                                <TableCell>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => updateOrderStatus(order.id, "Processing")}>
                                                Mark as Processing
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => updateOrderStatus(order.id, "Shipped")}>
                                                Mark as Shipped
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => updateOrderStatus(order.id, "Delivered")}>
                                                Mark as Delivered
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => updateOrderStatus(order.id, "Cancelled")} className="text-destructive">
                                                Cancel Order
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default AdminOrders;
