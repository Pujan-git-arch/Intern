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
    TextField,
    Box,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from "@mui/material"

import api from "../services/api";
import { useListFilter } from "../hooks/useListFilter";

type User = {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    age: number;
    gender: string;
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
    const [total,setTotal] = useState<number>(0);
    const {
        query,
        onPageChange,
        onPageSizeChange,
        onSearchChange,
        onFilterChange,
    } = useListFilter();
    
    const pagination: PaginationState = {
        pageIndex: query.page,
        pageSize: query.pageSize,
    };

    useEffect(() => {
        const fetchUsers = async () => {
            try{
                setLoading(true);
                setError("");

                const hasSearch = Boolean(query.search.trim());
                const hasGender = Boolean(query.filters.gender);
                const hasBothFilters = hasSearch && hasGender;

                const endpoint = hasSearch
                    ? "/users/search"
                    : hasGender
                        ? "/users/filter"
                        : "/users";

                const skip = query.page * query.pageSize;
                const response = await api.get<UsersResponse>(endpoint, {
                    params: {
                        skip: hasBothFilters ? 0 : skip,
                        limit: hasBothFilters ? 0 : query.pageSize,

                        ...(hasSearch && { q: query.search.trim() }),
                        ...(hasGender && { key: "gender", value: query.filters.gender }),
                    },
                });


               const users = hasBothFilters
                    ? response.data.users.filter(
                        (user) => user.gender === query.filters.gender
                    )
                    : response.data.users;

                const paginatedUsers = hasBothFilters
                    ? users.slice(skip, skip + query.pageSize)
                    : users;

                setData(paginatedUsers);
                setTotal(hasBothFilters ? users.length : response.data.total);
            } catch {
                setError("Failed to fetch users. Please try again.");
            } finally {
                setLoading(false);
            }
        }
        fetchUsers();
}, [query.page, query.pageSize, query.search, query.filters.gender]);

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
        onPaginationChange: (updater) => {
            const nextPagination =
                typeof updater === "function"
                ? updater(pagination)
                : updater;

            if (nextPagination.pageIndex !== query.page) {
                onPageChange(nextPagination.pageIndex);
            }

            if (nextPagination.pageSize !== query.pageSize) {
                onPageSizeChange(nextPagination.pageSize);
            }
            }, // Update the pagination state when the user changes the page or page size
        pageCount: Math.ceil(total / pagination.pageSize), // Calculate the total number of pages based on the total number of users and the page size
    });


    if (error) {
        return <Typography color="error">{error}</Typography>;
    }




return (
    <Box>

        
        <TextField label="Search users"
            variant="outlined"
            size="small"
            sx={{ mb: 2, backgroundColor: "white" }}
            value={query.search}
            onChange={(e) => onSearchChange(e.target.value)}
            />
        <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel id="gender-filter-label">Gender</InputLabel>

            <Select
                labelId="gender-filter-label"
                value={query.filters.gender}
                label="Gender"
                sx={{ mb: 2, backgroundColor: "white" }}
                onChange={(event) =>
                onFilterChange("gender", event.target.value)
                }
            >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
            </Select>
        </FormControl>
        <Typography>
            Selected gender: {query.filters.gender || "All"}
        </Typography>
        {loading && <CircularProgress size={20} />}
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
                onPageChange={(_, newPage) => onPageChange(newPage)}
                onRowsPerPageChange={(event) => {
                    onPageSizeChange(Number(event.target.value));
                }}
                rowsPerPageOptions={[2,5, 10, 25, 50]}
            />
    
        </TableContainer>
                    
                    
                    
                    
                    
    </Box>
    )
}
export default UsersTable;