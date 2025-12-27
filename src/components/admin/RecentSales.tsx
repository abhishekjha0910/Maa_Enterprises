import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Mock recent sales data
const recentSales = [
    {
        name: "Rahul Sharma",
        email: "rahul@example.com",
        amount: "₹4,500.00",
        initials: "RS"
    },
    {
        name: "Priya Patel",
        email: "priya@example.com",
        amount: "₹12,400.00",
        initials: "PP"
    },
    {
        name: "Amit Singh",
        email: "amit@example.com",
        amount: "₹2,500.00",
        initials: "AS"
    },
    {
        name: "Sneha Reddy",
        email: "sneha@example.com",
        amount: "₹8,500.00",
        initials: "SR"
    },
    {
        name: "Vikram Malhotra",
        email: "vikram@example.com",
        amount: "₹15,000.00",
        initials: "VM"
    },
];

export function RecentSales() {
    return (
        <div className="space-y-8">
            {recentSales.map((sale, index) => (
                <div key={index} className="flex items-center">
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={`/avatars/${index + 1}.png`} alt="Avatar" />
                        <AvatarFallback>{sale.initials}</AvatarFallback>
                    </Avatar>
                    <div className="ml-4 space-y-1">
                        <p className="text-sm font-medium leading-none">{sale.name}</p>
                        <p className="text-sm text-muted-foreground">
                            {sale.email}
                        </p>
                    </div>
                    <div className="ml-auto font-medium">{sale.amount}</div>
                </div>
            ))}
        </div>
    )
}
