// REACT
import React, { useState } from 'react';
// MUI
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
// COMPONENTS
import BlogCard from '../Cards/BlogCard';
// IMAGES
import domImage from "../../Assets/img/domImage1.jpg";
import domImage2 from "../../Assets/img/domImage2.jpg";
import domImage3 from "../../Assets/img/domImage3.jpg";
import missLu from "../../Assets/img/missLu.jpg";
import tanDog from "../../Assets/img/tanDog.jpg";
import soliders from "../../Assets/img/solidersMemory.jpg";
import guards from "../../Assets/img/honorGuards.jpg";


function TabPanel(props) {
  const { children, value, index, ...other } = props;


  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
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
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}


const BlogTabs = () => {
  // States
  const [value, setValue] = useState(0);
  const xs = useMediaQuery('(max-width:575px)');
  const sm = useMediaQuery('(min-width:576px)');

  // Handlers
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // Jsx
  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="Popular articles tabs"
          centered={xs} variant={sm ? "fullWidth" : "scrollable"} scrollButtons={sm && "auto"}
        >
          <Tab label="Memorial" {...a11yProps(0)} />
          <Tab label="Funeral" {...a11yProps(1)} />
          <Tab label="Pets" {...a11yProps(2)} />
          <Tab label="Grieving" {...a11yProps(3)} />
          <Tab label="Support" {...a11yProps(4)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <div className='row g-3 justify-content-center align-items-center'>
          <div className='col-12 col-md-6'>
            <BlogCard src={soliders} heading="Future of Work" bodyText="Majority of peole will work in jobs that don&apos;t exist today." name="Miss Lu" avatar={missLu} date="April 26" verified={true} featured={true} />
          </div>
          <div className='col-12 col-md-6'>
            <BlogCard src={guards} heading="Future of Learning" bodyText="A constant ability to learn will be on the most crucial skills" name="Miss Lu" avatar={missLu} date="April 26" verified={true} featured={true} />
          </div>
        </div>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <div className='row g-3 justify-content-center align-items-center'>
          <div className='col-12 col-md-6'>
            <BlogCard src={tanDog} heading="Future of Data" bodyText="Thanks to never-ending piles of data &amp; the amount of insight." name="Miss Lu" avatar={missLu} date="April 26" verified={true} featured={true} />
          </div>
          <div className='col-12 col-md-6'>
            <BlogCard src={domImage3} heading="Future of Data" bodyText="Thanks to never-ending piles of data &amp; the amount of insight." name="Miss Lu" avatar={missLu} date="April 26" verified={true} featured={true} />
          </div>
        </div>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <div className='row g-3 justify-content-center align-items-center'>
          <div className='col-12 col-md-6'>
            <BlogCard src={domImage} heading="Future of Work" bodyText="Majority of peole will work in jobs that don&apos;t exist today." name="Miss Lu" avatar={missLu} date="April 26" verified={true} featured={true} />
          </div>
          <div className='col-12 col-md-6'>
            <BlogCard src={domImage2} heading="Future of Work" bodyText="Majority of peole will work in jobs that don&apos;t exist today." name="Miss Lu" avatar={missLu} date="April 26" verified={true} featured={true} />
          </div>
        </div>
      </TabPanel>
      <TabPanel value={value} index={3}>
        <div className='row g-3 justify-content-center align-items-center'>
          <div className='col-12 col-md-6'>
            <BlogCard src={domImage3} heading="Future of Work" bodyText="Majority of peole will work in jobs that don&apos;t exist today." name="Miss Lu" avatar={missLu} date="April 26" verified={true} featured={true} />
          </div>
          <div className='col-12 col-md-6'>
            <BlogCard src={domImage} heading="Future of Work" bodyText="Majority of peole will work in jobs that don&apos;t exist today." name="Miss Lu" avatar={missLu} date="April 26" verified={true} featured={true} />
          </div>
        </div>
      </TabPanel>
      <TabPanel value={value} index={4}>
        <div className='row g-3 justify-content-center align-items-center'>
          <div className='col-12 col-md-6'>
            <BlogCard src={domImage} heading="Future of Work" bodyText="Majority of peole will work in jobs that don&apos;t exist today." name="Miss Lu" avatar={missLu} date="April 26" verified={true} featured={true} />
          </div>
          <div className='col-12 col-md-6'>
            <BlogCard src={domImage} heading="Future of Work" bodyText="Majority of peole will work in jobs that don&apos;t exist today." name="Miss Lu" avatar={missLu} date="April 26" verified={true} featured={true} />
          </div>
        </div>
      </TabPanel>
    </Box>
  );
}

export default BlogTabs