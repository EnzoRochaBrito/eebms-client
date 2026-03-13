import { ExpenseStatus } from "./expense-status-type";

export const expenseStatusColor: Record<ExpenseStatus, string> = {
    pending: "#fef3c6",
    accepted: "#dbeafe",
    reimbursed: "#b9f8cf",
    denied: "#ffc9c9",
}