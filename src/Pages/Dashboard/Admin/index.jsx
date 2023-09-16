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
import { useNavigate } from "react-router-dom";
import MemoryTab from "./MemoryTab";
import PetsTab from "./PetsTab";
import Users from "./Users";
import DashboardIcon from '@mui/icons-material/Dashboard';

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
  const [selectedTab, setSelectedTab] = useState("roles");
  const role = Cookies.get('role');
  const [isLifeStonesOpen, setIsLifeStonesOpen] = useState(false);
  const [isPetsTabOpen, setIsPetsTabOpen] = useState(false);
  const [isMemories, setIsMemories] = useState(false);
  const [humanData, setHumanData] = useState(null);
  const [petsData, setPetsData] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const [memoryTitle, setMemoryTitle] = useState(null);
  const [openMemoryModal, setOpenMemoryModal] = useState(false);
  const token = Cookies.get("Token");
  const navigate = useNavigate();
  const tabs = [

    {
      'name': 'dashboard',
      'icon': <DashboardIcon />
    },
    role === 'super_administrator' && {
      'name': 'roles',
      'icon': <PeopleIcon />
    },
    {
      'name': 'Human',
      'icon': <Diversity2Icon />,
      'subTabs': [
        {
          'name': 'pending',
          'icon': <PendingActionsIcon />
        },
        {
          'name': 'approved',
          'icon': <PendingActionsIcon />
        },
        {
          'name': 'rejected',
          'icon': <PendingActionsIcon />
        },
        {
          'name': 'humanStones',
          'icon': <PeopleIcon />
        },
      ],
    },
    {
      'name': 'pets',
      'icon': <PetsIcon />,
      'subTabs': [
        {
          'name': 'pending',
          'icon': <PendingActionsIcon />
        },
        {
          'name': 'approved',
          'icon': <PendingActionsIcon />
        },
        {
          'name': 'rejected',
          'icon': <PendingActionsIcon />
        },
        {
          'name': 'petStones',
          'icon': <PendingActionsIcon />
        },
      ],
    },
    {
      'name': 'users',
      'icon': <PendingActionsIcon />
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
      ],
    },
  ].filter(Boolean);

  useEffect(()=>{
    sessionStorage.setItem('users', JSON.stringify(users));
  },[]);

  const handleTabClick = (tabName) => {
    setSelectedTab(tabName);
    if (tabName === 'Human') {
      setIsLifeStonesOpen(true);
    } else if (tabName === 'pets') {
      setIsPetsTabOpen(true);
    }else if (tabName === 'memories') {
      setIsMemories(true);
      fetchHumans(setHumanData, setIsloading, token);
      fetchPets(setPetsData, setIsloading, token)
    }
    else {
      setIsLifeStonesOpen(false);
      setIsMemories(true);
      setIsPetsTabOpen(false);
    }
  };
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
                  <ListItemText primary={tab.name.charAt(0).toUpperCase() + tab.name.slice(1)} />
                </ListItem>
              )}
              {tab && tab.subTabs && isLifeStonesOpen && tab.name === 'Human' && role === 'super_administrator' && (
                <List>
                  {tab.subTabs.map((subTab, subInd) => (
                    <ListItem
                      button
                      key={subInd}
                      onClick={() => setSelectedTab(subTab.name)}
                      style={{ marginLeft: '40px' }}
                      selected={selectedTab === subTab.name}
                    >
                      <ListItemIcon>
                        {subTab.icon}
                      </ListItemIcon>
                      <ListItemText primary={subTab.name.charAt(0).toUpperCase() + subTab.name.slice(1)} />
                    </ListItem>
                  ))}
                </List>
              )}
              {tab && tab.subTabs && isPetsTabOpen && tab.name === 'pets' && role === 'super_administrator' && (
                <List>
                  {tab.subTabs.map((subTab, subInd) => (
                    <ListItem
                      button
                      key={subInd}
                      onClick={() => setSelectedTab(subTab.name)}
                      style={{ marginLeft: '40px' }}
                      selected={selectedTab === subTab.name}
                    >
                      <ListItemIcon>
                        {subTab.icon}
                      </ListItemIcon>
                      <ListItemText primary={subTab.name.charAt(0).toUpperCase() + subTab.name.slice(1)} />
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
                      onClick={() => setSelectedTab(subTab.name)}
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
        {(selectedTab === "roles" && role === 'super_administrator') && (
          <RolesTab />
        )}
        {selectedTab === "humanStones" && (
          <LifeStonesTab />
        )}
        {selectedTab === "pending" && (
          <LifeStonesStatusTab title={'pending'} />
        )}
        {selectedTab === "approved" && (
          <LifeStonesStatusTab title={'approved'} />
        )}
        {selectedTab === "rejected" && (
          <LifeStonesStatusTab title={'rejected'} />
        )}
        {selectedTab === "petStones" && (
          <PetsTab />
        )}
        {selectedTab === "status" && (
          <div>Status Tab Content</div>
        )}
        {(selectedTab === "human_memories") && (
          <MemoryTab memoryTitle={'Human'} />
        )}
        {(selectedTab === "pets_memories") && (
          <MemoryTab memoryTitle={'Pets'} />
        )}

        {selectedTab === "users" && (
          <Users />
        )}

        <CreateMemoryModal
          show={openMemoryModal}
          modalHandler={() => setOpenMemoryModal(!openMemoryModal)}
          title={memoryTitle}
        />
      </div>
    </div>
  );
};

export default Admin;
