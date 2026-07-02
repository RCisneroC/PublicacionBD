import { useState, useEffect } from 'react';
import { Box, CircularProgress, Card, CardContent, useTheme, Alert } from '@mui/material';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

export default function ReadmePage() {
  const theme = useTheme();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 👇 ÚNICO URL que vamos a usar
    const readmeUrl = `${import.meta.env.VITE_APP_BASE_NAME}readme.txt`;
    console.log('Readme URL:', readmeUrl);

    fetch(readmeUrl)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.text();
      })
      .then((text) => {
        setContent(text);
        setError(null);
      })
      .catch((err) => {
        console.error('Error README:', err);
        setError(`Error al cargar el README: ${err.message}`);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box sx={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      {loading ? (
        <CircularProgress />
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <Card sx={{ boxShadow: 3 }}>
          <CardContent>
            <Box
              sx={{
                '& h1': {
                  fontSize: '2.5rem',
                  mt: '30px',
                  mb: '15px',
                  color: theme.palette.primary.main,
                  fontWeight: 'bold'
                },
                '& h2': {
                  fontSize: '1.8rem',
                  mt: '25px',
                  mb: '12px',
                  color: theme.palette.primary.main,
                  borderBottom: `2px solid ${theme.palette.secondary.main}`,
                  pb: '8px'
                },
                '& h3': {
                  fontSize: '1.3rem',
                  mt: '15px',
                  mb: '10px',
                  color: theme.palette.primary.light
                },
                '& p': {
                  mb: '15px',
                  lineHeight: 1.8,
                  fontSize: '16px',
                  color: theme.palette.text.primary
                },
                '& ul, & ol': { ml: '20px', mb: '15px' },
                '& li': { mb: '8px', lineHeight: 1.6 },
                '& code': {
                  backgroundColor: theme.palette.grey[100],
                  color: theme.palette.error.main,
                  px: '6px',
                  py: '2px',
                  borderRadius: '4px',
                  fontFamily: '"Courier New", monospace',
                  fontSize: '14px'
                },
                '& pre': {
                  backgroundColor: theme.palette.mode === 'dark' ? '#1e1e1e' : '#2d2d2d',
                  color: theme.palette.mode === 'dark' ? '#d4d4d4' : '#f8f8f2',
                  p: '16px',
                  borderRadius: '6px',
                  overflow: 'auto',
                  mb: '15px',
                  borderLeft: `4px solid ${theme.palette.secondary.main}`,
                  '& code': {
                    color: theme.palette.mode === 'dark' ? '#d4d4d4' : '#f8f8f2',
                    backgroundColor: 'transparent',
                    p: 0
                  }
                },
                '& table': {
                  borderCollapse: 'collapse',
                  width: '100%',
                  mb: '15px'
                },
                '& th, & td': {
                  border: `1px solid ${theme.palette.divider}`,
                  p: '12px',
                  textAlign: 'left'
                },
                '& th': {
                  backgroundColor: theme.palette.primary.main,
                  color: theme.palette.primary.contrastText,
                  fontWeight: 'bold'
                },
                '& tr:nth-of-type(even)': {
                  backgroundColor: theme.palette.grey[50]
                },
                '& a': {
                  color: theme.palette.secondary.main,
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' }
                }
              }}
            >
              <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
                {content}
              </ReactMarkdown>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}
