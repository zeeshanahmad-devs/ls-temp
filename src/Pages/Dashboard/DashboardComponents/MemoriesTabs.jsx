import React, { useState } from 'react';
// COMPONENTS
import NoMemoryCard from './NoMemoryCard';
import TabsMemoryCard from './TabsMemoryCard';
import CreateLifestoneModal from './CreateLifestoneModal';
// IMAGES
import tanDog from "../../../Assets/img/tanDog.jpg";
import petCat from "../../../Assets/img/petCat.jpg";
import brownDog from "../../../Assets/img/image4.png";
import sunsetTree from "../../../Assets/img/sunsetAndTree.jpg";
// MUI
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import PropTypes from 'prop-types';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { StyledEngineProvider } from '@mui/material/styles';


// MUI THEME PROVIDER
const customTheme = createTheme({
  palette: {
    primary: {
      main: "#5bb4d6"
    },
  },
  components: {
    MuiBox: {
      root: {
        minHeight: "300px"
      }
    }
  },
  overrides: {

  }
});



// COMPONENT FUNCTION
const MemoriesTabs = () => {
  // States
  const [value, setValue] = useState(0);
  const matches = useMediaQuery('(max-width:767px)');
  const [openMemoryForm, setOpenMemoryForm] = useState(false);




  // MUI Tabs
  function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`full-width-tabpanel-${index}`}
        aria-labelledby={`full-width-tab-${index}`}
        {...other}
      >
        {value === index && (
          <Box sx={{ p: 3 }}>
            <div style={{ width: "100%", height: "100%" }}>{children}</div>
          </Box>
        )}
      </div>
    );
  }

  TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      'aria-controls': `full-width-tabpanel-${index}`,
    };
  }


  //   Handlers
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleCreateMemory = () => setOpenMemoryForm(!openMemoryForm)


  // Jsx
  return (
    <div className='row g-0 align-items-center'>
      <div className='col-12 px-3 px-sm-4 py-4'>
        <ThemeProvider theme={customTheme}>
          <Box sx={{ width: '100%' }}>
            <div className='col-12 position-relative'>
              <div className='lsCreateMemoryBtn mb-4 mb-md-0 text-end'>
                <button className='btnBase primaryBg rounded-1' onClick={handleCreateMemory}>Create moment</button>
              </div>
            </div>
            {
              matches ? (
                <Box sx={{ borderBottom: 1, borderColor: 'divider', width: "100%" }}>
                  <Tabs value={value} onChange={handleChange} aria-label="basic tabs example" variant="scrollable" >
                    <Tab label="All Memories" {...a11yProps(0)} sx={{ width: "16.67%" }} />
                    <Tab label="2012" {...a11yProps(1)} sx={{ width: "16.67%" }} />
                    <Tab label="2013" {...a11yProps(2)} sx={{ width: "16.67%" }} />
                    <Tab label="2014" {...a11yProps(3)} sx={{ width: "16.67%" }} />
                    <Tab label="2015" {...a11yProps(4)} sx={{ width: "16.67%" }} />
                    <Tab label="2016" {...a11yProps(5)} sx={{ width: "16.67%" }} />
                  </Tabs>
                </Box>
              ) :
                <Box sx={{ borderBottom: 1, borderColor: 'divider', width: "75%" }}>
                  <Tabs value={value} onChange={handleChange} aria-label="basic tabs example" variant="scrollable" >
                    <Tab label="All Memories" {...a11yProps(0)} sx={{ width: "16.67%" }} />
                    <Tab label="2012" {...a11yProps(1)} sx={{ width: "16.67%" }} />
                    <Tab label="2013" {...a11yProps(2)} sx={{ width: "16.67%" }} />
                    <Tab label="2014" {...a11yProps(3)} sx={{ width: "16.67%" }} />
                    <Tab label="2015" {...a11yProps(4)} sx={{ width: "16.67%" }} />
                    <Tab label="2016" {...a11yProps(5)} sx={{ width: "16.67%" }} />
                  </Tabs>
                </Box>
            }
            <StyledEngineProvider injectFirst>
              <TabPanel value={value} index={0} className="lsMemoriesPanel">
                <NoMemoryCard />
              </TabPanel>
              <TabPanel value={value} index={1} className="lsMemoriesPanel">
                <div className='overflow-hidden'>
                  <div className='row g-3 align-items-center'>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={tanDog} underReview={true} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." />
                    </div>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={sunsetTree} underReview={false} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." respect="21" />
                    </div>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={tanDog} underReview={true} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." />
                    </div>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={petCat} underReview={false} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." respect="21" />
                    </div>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={brownDog} underReview={false} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." respect="18" />
                    </div>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={sunsetTree} underReview={false} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." respect="21" />
                    </div>
                  </div>
                </div>
              </TabPanel>
              <TabPanel value={value} index={2} className="lsMemoriesPanel">
                <div className='overflow-hidden'>
                  <div className='row g-3 align-items-center'>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={brownDog} underReview={false} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." respect="18" />
                    </div>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={sunsetTree} underReview={false} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." respect="21" />
                    </div>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={tanDog} underReview={true} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." />
                    </div>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={petCat} underReview={false} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." respect="18" />
                    </div>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={sunsetTree} underReview={false} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." respect="10" />
                    </div>
                    <div className='col-12 col-md-6 col-lg-4'>
                      <TabsMemoryCard srcImg={petCat} underReview={false} title="Hazel&#39;s 5th birthday party" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standar unknown printer took..." respect="21" />
                    </div>
                  </div>
                </div>
              </TabPanel>
              <TabPanel value={value} index={3} className="lsMemoriesPanel">
                <NoMemoryCard />
              </TabPanel>
              <TabPanel value={value} index={4} className="lsMemoriesPanel">
                <NoMemoryCard />
              </TabPanel>
              <TabPanel value={value} index={5} className="lsMemoriesPanel">
                <NoMemoryCard />
              </TabPanel>
            </StyledEngineProvider>
          </Box>
        </ThemeProvider>
      </div>
      <CreateLifestoneModal show={openMemoryForm} modalHandler={handleCreateMemory} title="Create a memory" modalFor="createMemory" />
    </div>
  )
}

export default MemoriesTabs