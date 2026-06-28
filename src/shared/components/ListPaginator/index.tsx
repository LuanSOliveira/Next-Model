'use client';

import { useThemeStore } from '@/store';
import { Pagination } from '@mui/material';

interface Props {
  selectedPage: number;
  setSelectePage: (value: number) => void;
  countPage: number;
}

const ListPaginator = ({ countPage, selectedPage, setSelectePage }: Props) => {
  const { theme } = useThemeStore();
  return (
    <div className="w-full flex justify-center items-center pt-5">
      <Pagination
        count={countPage}
        color="standard"
        page={selectedPage}
        onChange={(_, value) => setSelectePage(value)}
        variant="outlined"
        shape="rounded"
        size="small"
        showFirstButton
        showLastButton
        sx={{
          '& .MuiPaginationItem-root': {
            color: theme === 'dark' ? '#e5e7eb' : '#1f2937',
            borderColor: theme === 'dark' ? '#4b5563' : '#d1d5db',
            '&:hover': {
              backgroundColor: theme === 'dark' ? '#374151' : '#f3f4f6',
            },
          },
          '& .MuiPaginationItem-root.Mui-selected': {
            backgroundColor: theme === 'dark' ? '#26BB37' : '#26BB37',
            color: '#fff',
            '&:hover': {
              backgroundColor: theme === 'dark' ? '#23a832' : '#23a832',
            },
          },
          '& .MuiPaginationItem-root.Mui-disabled': {
            opacity: 0.5,
          },
        }}
      />
    </div>
  );
};

export default ListPaginator;
