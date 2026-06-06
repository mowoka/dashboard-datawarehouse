import { styled } from '@mui/material/styles'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell, { tableCellClasses } from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import {
  Box,
  Chip,
  IconButton,
  LinearProgress,
  Tooltip,
  Typography,
} from '@mui/material'
import { Edit } from '@mui/icons-material'

import type { InventoryBatchModel } from '../../types/type-model'
import { formatDateTime } from '../../utils/func'

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    fontWeight: 700,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}))

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}))

interface TableInventoryBatchProps {
  data: InventoryBatchModel[]
  isLoading?: boolean
  onInventoryBatchEdit: (batch: InventoryBatchModel) => void
}

export function TableInventoryBatch({
  data,
  isLoading = false,
  onInventoryBatchEdit,
}: TableInventoryBatchProps) {
  return (
    <Box sx={{ my: 2 }}>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="inventory batch table">
          <TableHead>
            <TableRow>
              <StyledTableCell align="left">Nama product</StyledTableCell>
              <StyledTableCell align="left">Sku</StyledTableCell>
              <StyledTableCell align="center">Stock</StyledTableCell>
              <StyledTableCell align="center">Sisa stock</StyledTableCell>
              <StyledTableCell align="center">Tanggal masuk</StyledTableCell>
              <StyledTableCell align="center">PIC</StyledTableCell>
              <StyledTableCell align="center">Status</StyledTableCell>
              <StyledTableCell align="center"></StyledTableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((batch) => (
              <StyledTableRow key={batch.id}>
                <StyledTableCell
                  component="th"
                  scope="row"
                  sx={{ fontWeight: 700 }}
                >
                  {batch.product.productName}
                </StyledTableCell>
                <StyledTableCell align="left">
                  {batch.product.sku}
                </StyledTableCell>
                <StyledTableCell align="center">
                  {batch.quantity}
                </StyledTableCell>
                <StyledTableCell align="center">
                  {batch.remainingQty}
                </StyledTableCell>
                <StyledTableCell align="center">
                  {formatDateTime(batch.entryDate)}
                </StyledTableCell>
                <StyledTableCell align="center">
                  <Tooltip title={batch.picIn.role}>
                    <Typography variant="body2">{batch.picIn.name}</Typography>
                  </Tooltip>
                </StyledTableCell>
                <StyledTableCell align="center">
                  <Chip
                    label={batch.status}
                    color={
                      batch.status.toLowerCase() === 'available'
                        ? 'success'
                        : 'error'
                    }
                  />
                </StyledTableCell>
                <StyledTableCell align="center">
                  <IconButton onClick={() => onInventoryBatchEdit(batch)}>
                    <Edit />
                  </IconButton>
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {isLoading && <LinearProgress aria-label="Loading inventory batches" />}
    </Box>
  )
}
