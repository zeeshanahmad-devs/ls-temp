import * as React from 'react';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#5bb4d6',
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

export default function UsersTable({rows}) {
  return (
    <TableContainer component={Paper} style={{marginBottom:'20px'}}>
      <Table  aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>Name</StyledTableCell>
            <StyledTableCell align="right">Level</StyledTableCell>
            {/* <StyledTableCell align="right">Actions</StyledTableCell> */}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows && rows.length> 0 ? rows.map((row) => (
            <StyledTableRow key={row?.name}>
              <StyledTableCell component="th" scope="row">
                {row?.name}
              </StyledTableCell>
              <StyledTableCell align="right">{row?.level}</StyledTableCell>
              {/* <StyledTableCell align="right">
                <div className='actionsButton'>
                <EditIcon style={{cursor:'pointer', color:'#5bb4d6'}}/>
                <div style={{width:'1px',background:'black'}}></div>
                <DeleteIcon style={{cursor:'pointer', color:'#5bb4d6'}}/>
                </div>
              </StyledTableCell> */}
            </StyledTableRow>
          )) : <StyledTableCell align="right">No Data Found</StyledTableCell>}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
