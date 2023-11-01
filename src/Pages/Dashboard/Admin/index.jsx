import React, { useEffect, useState } from "react";
import { Drawer, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import AdminHeader from "./Header";
import brand from "../../../Assets/img/brand.svg";
import LifeStonesTab from "./LifeStonesTab";
import "./Admin.css"; // Import the custom CSS file
import RolesTab from "./RolesTab";
import Diversity2Icon from '@mui/icons-material/Diversity2';
import PeopleIcon from '@mui/icons-material/People';
import PetsIcon from '@mui/icons-material/Pets';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import Cookies from "js-cookie";
import Diversity1Icon from '@mui/icons-material/Diversity1';
import LifeStonesStatusTab from "./LifeStonesStatusTab";
import { fetchHumans, fetchPets } from "../../../api";
import CreateMemoryModal from "./CreateMemoryModal";
import { useLocation, useNavigate } from "react-router-dom";
import MemoryTab from "./MemoryTab";
import PetsTab from "./PetsTab";
import Users from "./Users";
import DashboardIcon from '@mui/icons-material/Dashboard';
import BeenhereIcon from '@mui/icons-material/Beenhere';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import SupervisedUserCircleIcon from '@mui/icons-material/SupervisedUserCircle';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import Dashboard from "./Dashboard";
import FamilyTab from "./FamilyTab";
const users = [
  {
    'fname': 'Muhammad',
    'lname': 'Asadullah',
    'email': 'asad@gmail.com',
    'phone': '03000101010'
  },
  {
    'fname': 'Muhammad',
    'lname': 'Bilal',
    'email': 'bilal@gmail.com',
    'phone': '03000101010'
  },
  {
    'fname': 'Muhammad',
    'lname': 'Aashan',
    'email': 'aashan@gmail.com',
    'phone': '03000101010'
  },
]

const Admin = () => {
  const [selectedTab, setSelectedTab] = useState("dashboard");
  const role = Cookies.get('role');
  const [isLifeStonesOpen, setIsLifeStonesOpen] = useState(false);
  const [isPetsTabOpen, setIsPetsTabOpen] = useState(false);
  const [isMemories, setIsMemories] = useState(false);
  const [isFamilyTab, setIsFamilyTab] = useState(false);
  const [humanData, setHumanData] = useState(null);
  const [petsData, setPetsData] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const [memoryTitle, setMemoryTitle] = useState(null);
  const [openMemoryModal, setOpenMemoryModal] = useState(false);
  const token = Cookies.get("Token");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const tabParam = queryParams.get("tab");
    if (tabParam) {
      setSelectedTab(tabParam);
      if (tabParam === 'pending_human' || tabParam === 'approved_human' || tabParam === 'rejected_human' || tabParam === 'stones_human') {
        setIsLifeStonesOpen(true);
      }
      else if (tabParam === 'human_memories' || tabParam === 'pets_memories' || tabParam === 'pending_memory' || tabParam === 'approved_memory' || tabParam === 'rejected_memory') {
        setIsMemories(true);
      } else if (tabParam === 'pending_pets' || tabParam === 'approved_pets' || tabParam === 'rejected_pets' || tabParam === 'stones_pets') {
        setIsPetsTabOpen(true);
      }
    }

  }, [location]);


  const tabs = [

    {
      'name': 'dashboard',
      'icon': <DashboardIcon />
    },
    (role === 'super_administrator' || role === 'administrator') && {
      'name': 'roles',
      'icon': <AssignmentIndIcon />
    },
    {
      'name': 'Human',
      'icon': <Diversity2Icon />,
      'subTabs': [
        {
          'name': 'pending_human',
          'icon': <PendingActionsIcon />
        },
        {
          'name': 'approved_human',
          'icon': <BeenhereIcon />
        },
        {
          'name': 'rejected_human',
          'icon': <ThumbDownIcon />
        },
        {
          'name': 'stones_human',
          'icon': <PeopleIcon />
        },
      ],
    },
    {
      'name': 'pets',
      'icon': <PetsIcon />,
      'subTabs': [
        {
          'name': 'pending_pets',
          'icon': <PendingActionsIcon />
        },
        {
          'name': 'approved_pets',
          'icon': <BeenhereIcon />
        },
        {
          'name': 'rejected_pets',
          'icon': <ThumbDownIcon />
        },
        {
          'name': 'stones_pets',
          'icon': <PetsIcon />
        },
      ],
    },
    {
      'name': 'users',
      'icon': <SupervisedUserCircleIcon />
    },
    {
      'name': 'memories',
      'icon': <Diversity1Icon />,
      'subTabs': [
        {
          'name': 'human_memories',
          'icon': <PeopleIcon />
        },
        {
          'name': 'pets_memories',
          'icon': <PetsIcon />
        },
        {
          'name': 'pending_memory',
          'icon': <PendingActionsIcon />
        },
        {
          'name': 'approved_memory',
          'icon': <BeenhereIcon />
        },
        {
          'name': 'rejected_memory',
          'icon': <ThumbDownIcon />
        },
      ],
    },
    {
      'name': 'family',
      'icon': <Diversity1Icon />,
      'subTabs': [
        {
          'name': 'family_member',
          'icon': <PeopleIcon />
        },
        // {
        //   'name': 'pets_memories',
        //   'icon': <PetsIcon />
        // },
      ],
    },
  ].filter(Boolean);
  useEffect(() => {
    sessionStorage.setItem('users', JSON.stringify(users));
  }, []);

  const handleTabClick = (tabName) => {
    setSelectedTab(tabName);
    const queryParams = new URLSearchParams(location.search);
    queryParams.set('tab', tabName);
    navigate({ search: queryParams.toString() });
    if (tabName === 'Human') {

      setIsPetsTabOpen(false);
      setIsMemories(false);
      setIsFamilyTab(false);
      setIsLifeStonesOpen(true);

    } else if (tabName === 'pets') {

      setIsLifeStonesOpen(false);
      setIsMemories(false);
      setIsFamilyTab(false);
      setIsPetsTabOpen(true);


    } else if (tabName === 'memories') {
      setIsPetsTabOpen(false);
      setIsLifeStonesOpen(false);
      setIsFamilyTab(false);
      setIsMemories(true);

      fetchHumans(setHumanData, setIsloading, token);
      fetchPets(setPetsData, setIsloading, token)
    }
    else if (tabName === 'family') {
      setIsPetsTabOpen(false);
      setIsLifeStonesOpen(false);
      setIsMemories(false);
      setIsFamilyTab(true);
    }
    else {
      setIsLifeStonesOpen(false);
      setIsPetsTabOpen(false);
      setIsMemories(false);
      setIsFamilyTab(false);
    }
  };
  const getTitle = (title) => {
    if (title.includes('_')) {
      const parts = title.split('_');
      const textBeforeUnderscore = parts[0];
      return textBeforeUnderscore.charAt(0).toUpperCase() + textBeforeUnderscore.slice(1);
    } else {
      return title.charAt(0).toUpperCase() + title.slice(1);
    }
  }
  return (
    <div className="dashboardBody pb-md-5 pb-4">
      <div className="lifestoneBackdrop"></div>
      <AdminHeader />
      <Drawer variant="permanent" anchor="left">
        <div style={{ cursor: 'pointer', textAlign: "center", margin: '6px 0px', padding: '0px 51px' }} onClick={() => navigate('/')}>
          <img src={brand} alt="logo" />
        </div>
        <List>
          {tabs.map((tab, ind) => (
            <div key={ind}>
              {tab && (
                <ListItem
                  button
                  onClick={() => handleTabClick(tab.name)}
                  style={{ margin: '20px' }}
                  selected={selectedTab === tab.name || (isLifeStonesOpen && tab.name === 'Human')}
                >
                  <ListItemIcon>
                    {tab.icon}
                  </ListItemIcon>
                  <ListItemText primary={getTitle(tab.name)} />
                </ListItem>
              )}
              {tab && tab.subTabs && isLifeStonesOpen && tab.name === 'Human' && (role === 'super_administrator' || role === 'administrator') && (
                <List>
                  {tab.subTabs.map((subTab, subInd) => (
                    <ListItem
                      button
                      key={subInd}
                      onClick={() => {
                        const queryParams = new URLSearchParams(location.search);
                        queryParams.set('tab', subTab.name);
                        navigate({ search: queryParams.toString() });
                        setSelectedTab(subTab.name)
                      }}
                      style={{ marginLeft: '40px' }}
                      selected={selectedTab === subTab.name}
                    >
                      <ListItemIcon>
                        {subTab.icon}
                      </ListItemIcon>
                      <ListItemText primary={getTitle(subTab.name)} />
                    </ListItem>
                  ))}
                </List>
              )}
              {tab && tab.subTabs && isPetsTabOpen && tab.name === 'pets' && (role === 'super_administrator' || role === 'administrator') && (
                <List>
                  {tab.subTabs.map((subTab, subInd) => (
                    <ListItem
                      button
                      key={subInd}
                      onClick={() => {
                        const queryParams = new URLSearchParams(location.search);
                        queryParams.set('tab', subTab.name);
                        navigate({ search: queryParams.toString() });
                        setSelectedTab(subTab.name)
                      }}
                      style={{ marginLeft: '40px' }}
                      selected={selectedTab === subTab.name}
                    >
                      <ListItemIcon>
                        {subTab.icon}
                      </ListItemIcon>
                      <ListItemText primary={getTitle(subTab.name)} />
                    </ListItem>
                  ))}
                </List>
              )}
              {tab && tab.subTabs && isMemories && tab.name === 'memories' && (
                <List>
                  {tab.subTabs.map((subTab, subInd) => (
                    <ListItem
                      button
                      key={subInd}
                      onClick={() => {
                        const queryParams = new URLSearchParams(location.search);
                        queryParams.set('tab', subTab.name);
                        navigate({ search: queryParams.toString() });
                        setSelectedTab(subTab.name)
                      }}
                      style={{ marginLeft: '40px' }}
                      selected={selectedTab === subTab.name}
                    >
                      <ListItemIcon>
                        {subTab.icon}
                      </ListItemIcon>
                      <ListItemText primary={subTab.name.split('_')[0].charAt(0).toUpperCase() + subTab.name.split('_')[0].slice(1)} />
                    </ListItem>
                  ))}
                </List>
              )}
              {tab && tab.subTabs && isFamilyTab && tab.name === 'family' && (
                <List>
                  {tab.subTabs.map((subTab, subInd) => (
                    <ListItem
                      button
                      key={subInd}
                      onClick={() => {
                        const queryParams = new URLSearchParams(location.search);
                        queryParams.set('tab', subTab.name);
                        navigate({ search: queryParams.toString() });
                        setSelectedTab(subTab.name)
                      }}
                      style={{ marginLeft: '40px' }}
                      selected={selectedTab === subTab.name}
                    >
                      <ListItemIcon>
                        {subTab.icon}
                      </ListItemIcon>
                      <ListItemText primary={subTab.name.split('_')[0].charAt(0).toUpperCase() + subTab.name.split('_')[0].slice(1)} />
                    </ListItem>
                  ))}
                </List>
              )}
            </div>
          ))}
        </List>
      </Drawer>
      {/* Main Content */}
      <div className="main-content" style={{ marginLeft: "9%" }}>
        {(selectedTab === "roles" && (role === 'super_administrator' || role === 'administrator')) && (
          <RolesTab />
        )}
        {selectedTab === "stones_human" && (
          <LifeStonesTab />
        )}
        {selectedTab === "pending_human" && (
          <LifeStonesStatusTab title={'in-review'} type='human' />
        )}
        {selectedTab === "approved_human" && (
          <LifeStonesStatusTab title={'approved'} type='human' />
        )}
        {selectedTab === "rejected_human" && (
          <LifeStonesStatusTab title={'rejected'} type='human' />
        )}
        {selectedTab === "pending_pets" && (
          <LifeStonesStatusTab title={'in-review'} type='pets' />
        )}
        {selectedTab === "approved_pets" && (
          <LifeStonesStatusTab title={'approved'} type='pets' />
        )}
        {selectedTab === "rejected_pets" && (
          <LifeStonesStatusTab title={'rejected'} type='pets' />
        )}
        {selectedTab === "stones_pets" && (
          <PetsTab />
        )}
        {(selectedTab === "human_memories") && (
          <MemoryTab memoryTitle={'Human'} selectedTab ={selectedTab} />
        )}
        {(selectedTab === "pets_memories") && (
          <MemoryTab memoryTitle={'Pets'} selectedTab ={selectedTab}/>
        )}
        {selectedTab === "pending_memory" && (
          <MemoryTab memoryTitle={'in-review'} selectedTab ={selectedTab} />
        )}
        {selectedTab === "approved_memory" && (
          <MemoryTab memoryTitle={'approved'} selectedTab ={selectedTab}/>
        )}
        {selectedTab === "rejected_memory" && (
          <MemoryTab memoryTitle={'rejected'} selectedTab ={selectedTab} />
        )}
        {selectedTab === "users" && (
          <Users />
        )}
        {selectedTab === "dashboard" && (
          <Dashboard />
        )}
        {selectedTab === "family_member" && (
          <FamilyTab memoryTitle={'Family'} />
        )}

        {/* <CreateMemoryModal
          show={openMemoryModal}
          modalHandler={() => setOpenMemoryModal(!openMemoryModal)}
          title={memoryTitle}
        /> */}
      </div>
    </div>
  );
};

export default Admin;
