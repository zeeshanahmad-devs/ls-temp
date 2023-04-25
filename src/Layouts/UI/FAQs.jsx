// REACT
import React, { useEffect, useState } from 'react';
// MATERIAL UI
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// MUI ICONS
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// MUI THEMES

const customAccordionSummary = createTheme({
  typography: {
    body1: {
      fontWeight: "bold",
      fontFamily: "glory",
      fontSize: 22,
      padding: ' 0.5em 2em'
    }
  },
  components: {
    MuiAccordionSummary: {
      styleOverrides: {
        content: {
          "&.Mui-expanded": {
            borderBottom: '1px solid #ddd'
          }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: "22px !important",
          margin: "32px 0px",
          border: "1px solid #DBDBDB"
        }
      }
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          "&::before": {
            height: 0
          }
        }
      }
    }
  }
})

const customAccordionDetails = createTheme({
  typography: {
    body1: {
      fontFamily: "glory",
      fontSize: 28,
      padding: '1.5em 1.5em'
    }
  }
})


// COMPONENT FUNCTION
const FAQs = ({ data }) => {
  // States
  const [headingSize, setHeadingSize] = useState(22);
  const [detailsSize, setDetailsSize] = useState(28);


  let matched = useMediaQuery('(max-width:767px)');
  let sm = useMediaQuery('(max-width:575px)');

  useEffect(() => {
    if (sm) {
      setDetailsSize(16);
      setHeadingSize(18);
    } else if (matched) {
      setDetailsSize(20);
    } else {
      setDetailsSize(28);
      setHeadingSize(22);
    }
  }, [matched, sm])

  // Jsx
  return (
    <div>
      <section className='text-center'>
        <h1 className='primaryHeading'>Frequently Asked Questions</h1>
        <p className='paragraphNormal'>Let's see if we can help clarify some things for you</p>
      </section>
      <div className='customMarginBottom'>
        {data !== undefined ? data.map((e, index) =>
        (
          <ThemeProvider theme={customAccordionSummary}>
            <Accordion key={e.id}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`panel1a-content-${e.id}`}
                id={`panel1a-header-${e.id}`}
              >
                <Typography sx={{ fontSize: `${headingSize}px` }}>
                  {e.title}
                </Typography>
              </AccordionSummary>
              <ThemeProvider theme={customAccordionDetails}>
                <AccordionDetails>
                  <Typography sx={{ fontSize: `${detailsSize}px` }}>
                    {e.details}
                  </Typography>
                </AccordionDetails>
              </ThemeProvider>
            </Accordion>
          </ThemeProvider>

        )
        ) : (
          <div>
            <h1 className='primaryHeading text-danger text-center'>Data not found!</h1>
          </div>
        )}
      </div>
    </div>
  )
}

export default FAQs