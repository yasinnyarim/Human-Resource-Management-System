import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import http from '../api/http';

// MUI
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Toolbar,
  Typography,
  TablePagination,
  TextField,
  IconButton,
  Tooltip,
  CircularProgress,
  Alert,
  Switch,
  FormControlLabel,
  Avatar,
  Chip,
  Stack,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

// ---------- yardımcılar ----------
function descendingComparator(a, b, orderBy) {
  const av = (a?.[orderBy] ?? '').toString().toLocaleLowerCase('tr');
  const bv = (b?.[orderBy] ?? '').toString().toLocaleLowerCase('tr');
  if (bv < av) return -1;
  if (bv > av) return 1;
  return 0;
}

function getComparator(order, orderBy) {
  return order === 'desc'
      ? (a, b) => descendingComparator(a, b, orderBy)
      : (a, b) => -descendingComparator(a, b, orderBy);
}

function stableSort(array, comparator) {
  const stabilized = array.map((el, index) => [el, index]);
  stabilized.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });
  return stabilized.map((el) => el[0]);
}

// Tablonun başlık hücreleri
const headCells = [
  { id: 'firstName', label: 'Ad' },
  { id: 'lastName', label: 'Soyad' },
  { id: 'title', label: 'Ünvan' },
  { id: 'tcNo', label: 'TC No' },
  { id: 'actions', label: 'Aksiyon', disableSort: true },
];

// ---------- Bileşen ----------
export default function PersonelListesi() {
  const [personeller, setPersoneller] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // tablo durumları
  const [order, setOrder] = useState('asc');
  const [orderBy, setOrderBy] = useState('firstName');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [dense, setDense] = useState(false);
  const [query, setQuery] = useState('');

  // veri çek
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        setLoading(true);
        setError('');
        const res = await http.get('/personel'); // Authorization header http.js’den geliyor
        if (!mounted) return;
        const list = Array.isArray(res.data) ? res.data : [];
        setPersoneller(list);
      } catch (err) {
        console.error('Personel listesi hatası:', err?.response || err);
        const msg =
            err?.response?.status === 401
                ? 'Oturum bulunamadı. Lütfen tekrar giriş yapın.'
                : err?.response?.status === 403
                    ? 'Bu listeyi görüntüleme yetkiniz yok.'
                    : 'Veri çekerken bir hata oluştu.';
        setError(msg);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // filtrelenmiş + sıralanmış veriler
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    if (!q) return personeller;
    return personeller.filter((p) => {
      const ad = `${p?.firstName ?? ''}`.toLocaleLowerCase('tr');
      const soyad = `${p?.lastName ?? ''}`.toLocaleLowerCase('tr');
      const title = `${p?.title ?? ''}`.toLocaleLowerCase('tr');
      const tc = `${p?.tcNo ?? ''}`.toLocaleLowerCase('tr');
      return (
          ad.includes(q) ||
          soyad.includes(q) ||
          `${ad} ${soyad}`.includes(q) ||
          title.includes(q) ||
          tc.includes(q)
      );
    });
  }, [personeller, query]);

  const sorted = useMemo(
      () =>
          headCells.find((h) => h.id === orderBy && !h.disableSort)
              ? stableSort(filtered, getComparator(order, orderBy))
              : filtered,
      [filtered, order, orderBy]
  );

  const paged = useMemo(
      () =>
          sorted.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
      [sorted, page, rowsPerPage]
  );

  const handleRequestSort = (property) => {
    if (headCells.find((h) => h.id === property && h.disableSort)) return;
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value, 10));
    setPage(0);
  };

  // ---------- render ----------
  if (loading) {
    return (
        <Box sx={{ p: 3, display: 'flex', justifyContent: 'center' }}>
          <CircularProgress />
        </Box>
    );
  }

  if (error) {
    return (
        <Box sx={{ p: 3 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
    );
  }

  return (
      <Paper elevation={2} sx={{ width: '100%', overflow: 'hidden' }}>
        <Toolbar
            sx={{
              px: 2,
              py: 1.5,
              borderBottom: 1,
              borderColor: 'divider',
              gap: 2,
              flexWrap: 'wrap',
            }}
        >
          <Typography sx={{ flex: '1 1 auto' }} variant="h6" component="div">
            Personel Listesi
          </Typography>

          <TextField
              size="small"
              label="Ara (ad, soyad, ünvan, TC)"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              sx={{ minWidth: 260 }}
          />

          <FormControlLabel
              control={
                <Switch
                    checked={dense}
                    onChange={(e) => setDense(e.target.checked)}
                />
              }
              label="Yoğun görünüm"
          />
        </Toolbar>

        <TableContainer sx={{ maxHeight: 560 }}>
          <Table stickyHeader size={dense ? 'small' : 'medium'}>
            <TableHead>
              <TableRow>
                {headCells.map((headCell) => (
                    <TableCell
                        key={headCell.id}
                        sortDirection={orderBy === headCell.id ? order : false}
                        sx={{ fontWeight: 600, backgroundColor: 'background.paper' }}
                    >
                      {headCell.disableSort ? (
                          headCell.label
                      ) : (
                          <TableSortLabel
                              active={orderBy === headCell.id}
                              direction={orderBy === headCell.id ? order : 'asc'}
                              onClick={() => handleRequestSort(headCell.id)}
                          >
                            {headCell.label}
                          </TableSortLabel>
                      )}
                    </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {paged.map((p) => (
                  <TableRow
                      key={p.id ?? p.tcNo}
                      hover
                      sx={{
                        '&:nth-of-type(odd)': { backgroundColor: 'action.hover' },
                      }}
                  >
                    <TableCell>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{ width: 32, height: 32 }}>
                          {`${p?.firstName?.[0] ?? ''}${p?.lastName?.[0] ?? ''}`.toUpperCase()}
                        </Avatar>
                        <Typography>
                          {p.firstName} {p.lastName}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      {p.lastName}
                    </TableCell>

                    <TableCell>
                      <Chip label={p.title || '—'} size="small" />
                    </TableCell>

                    <TableCell sx={{ fontFamily: 'monospace' }}>
                      {p.tcNo || '—'}
                    </TableCell>

                    <TableCell width={100}>
                      <Tooltip title="Güncelle">
                        <IconButton
                            component={Link}
                            to={`/personel/${p.tcNo}`}
                            size="small"
                        >
                          <EditIcon fontSize="inherit" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
              ))}

              {paged.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={headCells.length} align="center">
                      <Typography variant="body2" color="text.secondary">
                        Kriterlere uygun kayıt bulunamadı.
                      </Typography>
                    </TableCell>
                  </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
            component="div"
            count={sorted.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[5, 10, 25, 50]}
            labelRowsPerPage="Sayfa başına"
        />
      </Paper>
  );
}
