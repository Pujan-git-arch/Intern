import {useMemo, useState, useEffect} from 'react';

import { useReactTable, getCoreRowModel, flexRender, type ColumnDef, type PaginationState, } from '@tanstack/react-table';

import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    CircularProgress,
    TablePagination,
} from "@mui/material"

import api from "../services/api";

type User = {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    age: number;
};

type UsersResponse = {
    users: User[];
    total: number;
    skip: number;
    limit: number;
};

function UsersTable() {
    const [data, setData] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState("");
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 10,
    });
    const [total,setTotal] = useState<number>(0);

    useEffect(() => {
        const fetchUsers = async () => {
            try{
                setLoading(true);
                setError("");

                const skip = pagination.pageIndex * pagination.pageSize;
                const response = await api.get<UsersResponse>("/users",{
                    params: {
                        skip,
                        limit: pagination.pageSize
                    }
                });

                setData(response.data.users);
                setTotal(response.data.total);
            } catch {
                setError("Failed to fetch users. Please try again.");
            } finally {
                setLoading(false);
            }
        }
        fetchUsers();
}, [pagination.pageIndex, pagination.pageSize]);

 // Define the columns for the table
 const columns = useMemo<ColumnDef<User>[]>(
    ()=>[
        {
            accessorKey: "id",
            header: "ID",
        },
        {
            accessorFn: (row) => `${row.firstName} ${row.lastName}`,
            id: "fullName",
            header: "Full Name",
        },
        {
            accessorKey: "email",
            header: "Email",
        },
        {
            accessorKey: "age",
            header: "Age",
        },

    ],
    []
 );

 // Create the table instance

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        manualPagination: true, // Enable manual pagination as we are fetching data from the server not managing it locally
        state:{ pagination }, // Pass the pagination state to the table
        onPaginationChange: setPagination, // Update the pagination state when the user changes the page or page size
        pageCount: Math.ceil(total / pagination.pageSize), // Calculate the total number of pages based on the total number of users and the page size
    });

    if (loading) {
        return  <CircularProgress />;
    }

    if (error) {
        return <Typography color="error">{error}</Typography>;
    }



return (
    <TableContainer component={Paper} elevation={24} >
        <Table>
            <TableHead>
                {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                            <TableCell key={header.id}>

                                { header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableHead>
            <TableBody>
                {table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id}>
                        {row.getVisibleCells().map((cell) => (
                            <TableCell key={cell.id}>
                                { flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
        <TablePagination
            component="div"
            count={total}
            page={pagination.pageIndex}
            rowsPerPage={pagination.pageSize}
            onPageChange={(_, newPage) => table.setPageIndex(newPage)}
            onRowsPerPageChange={(event) => {
                table.setPageSize(Number(event.target.value));
                table.setPageIndex(0); // Reset to the first page when changing the page size   
            }}
            rowsPerPageOptions={[2,5, 10, 25, 50]}
        />

    </TableContainer>
                
                
                
                
                
    )
}
export default UsersTable;