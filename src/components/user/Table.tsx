import { styled } from '@mui/material/styles'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell, { tableCellClasses } from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import type { UserModel } from '../../types/type-model'
import { Box, IconButton, LinearProgress, Tooltip } from '@mui/material'
import { formatDateTime } from '../../utils/func'
import { Edit } from '@mui/icons-material'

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
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}))

const IsUserActive = ({ isActive }: { isActive: boolean }) => {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Tooltip title={isActive ? 'Active' : 'Inactive'} placement="top">
        <Box
          sx={{
            width: 15,
            height: 15,
            bgcolor: isActive ? 'green' : 'red',
            borderRadius: '50%',
            justifySelf: 'center',
          }}
        />
      </Tooltip>
    </Box>
  )
}

interface TableUserProps {
  data: UserModel[]
  isLoading?: boolean
  onUserEdit: (userId: UserModel) => void
}

export function TableUser({
  data,
  isLoading = false,
  onUserEdit,
}: TableUserProps) {
  return (
    <Box sx={{ my: 2 }}>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Name</StyledTableCell>
              <StyledTableCell align="center">Email</StyledTableCell>
              <StyledTableCell align="center">Role</StyledTableCell>
              <StyledTableCell align="center">Is user active</StyledTableCell>
              <StyledTableCell align="center">Last login</StyledTableCell>
              <StyledTableCell align="center"></StyledTableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((user, index) => (
              <StyledTableRow key={index}>
                <StyledTableCell component="th" scope="row">
                  {user.name}
                </StyledTableCell>
                <StyledTableCell align="center">{user.email}</StyledTableCell>
                <StyledTableCell align="center">{user.role}</StyledTableCell>
                <StyledTableCell align="center">
                  <IsUserActive isActive={user.isActive} />
                </StyledTableCell>
                <StyledTableCell align="center">
                  {formatDateTime(user.lastLogin)}
                </StyledTableCell>
                <StyledTableCell align="center">
                  <IconButton onClick={() => onUserEdit(user)}>
                    <Edit />
                  </IconButton>
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {isLoading && <LinearProgress aria-label="Loading…" />}
    </Box>
  )
}
