import React, { useState } from "react";
import { Drawer, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import AdminHeader from "./Header";
import brand from "../../../Assets/img/brand.svg";
import LifeStonesTab from "./LifeStonesTab";
import "./Admin.css"; // Import the custom CSS file
import UsersTab from "./UsersTab";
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

const Admin = () => {
  const [selectedTab, setSelectedTab] = useState("users");
  const role = Cookies.get('role');
  const [isLifeStonesOpen, setIsLifeStonesOpen] = useState(false);
  const [isMemories, setIsMemories] = useState(false);
  const [humanData, setHumanData] = useState(null);
  const [petsData, setPetsData] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const [selectedHumanData, setSelectedHumanData] = useState(null);
  const [memoryTitle, setMemoryTitle] = useState(null);
  const [openMemoryModal, setOpenMemoryModal] = useState(false);
  const token = Cookies.get("Token");
  const navigate = useNavigate();
  const tabs = [
    {
      'name': 'users',
      'icon': <PeopleIcon />
    },
    {
      'name': 'lifestones',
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
      ],
    },
    {
      'name': 'pets',
      'icon': <PetsIcon />
    },
    {
      'name': 'status',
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
  ];

  const handleTabClick = (tabName) => {
    setSelectedTab(tabName);
    if (tabName === 'lifestones') {
      setIsLifeStonesOpen(true);
    } else if (tabName === 'memories') {
      setIsMemories(true);
      fetchHumans(setHumanData,setIsloading,token);
      fetchPets(setPetsData,setIsloading,token)
    }
    else {
      setIsLifeStonesOpen(false);
      setIsMemories(true);
    }
  };
  const handleHumanClick = (data)=>{
    setSelectedHumanData(data);
    setOpenMemoryModal(!openMemoryModal);
    setMemoryTitle('Human')
  }
  const handlePetsClick = (data)=>{
    setSelectedHumanData(data);
    setOpenMemoryModal(!openMemoryModal);
    setMemoryTitle('Pets')
  }
  return (
    <div className="dashboardBody pb-md-5 pb-4">
      <div className="lifestoneBackdrop"></div>
      <AdminHeader />
      <Drawer variant="permanent" anchor="left">
        <div style={{cursor:'pointer', textAlign: "center", margin: '6px 0px', padding: '0px 51px' }} onClick={()=>navigate('/')}>
          <img src={brand} alt="logo" />
        </div>
        <List>
          {tabs.map((tab, ind) => (
            <div key={ind}>
              <ListItem
                button
                onClick={() => handleTabClick(tab.name)}
                style={{ margin: '20px' }}
                selected={selectedTab === tab.name || (isLifeStonesOpen && tab.name === 'lifestones')}
              >
                <ListItemIcon>
                  {tab.icon}
                </ListItemIcon>
                <ListItemText primary={tab.name.charAt(0).toUpperCase() + tab.name.slice(1)} />
              </ListItem>
              {tab.subTabs && (isLifeStonesOpen && tab.name === 'lifestones') && (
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
              {tab.subTabs && (isMemories && tab.name === 'memories') && (
                // <List>
                //   {tab.subTabs.map((subTab, subInd) => (
                //     subTab.name == 'human' ?
                //     <ListItem
                //       button
                //       key={subInd}
                //       style={{ marginLeft: '20px' }}
                //       onClick={() => setSelectedTab(subTab.name)}
                //       selected={selectedTab === subTab.name}
                //     >
                //       <ListItemIcon>
                //         {subTab.icon}
                //       </ListItemIcon>
                //       <select
                //         name="human"
                //         id="human"
                //         className="form-control"
                //         style={{width:'180px'}}
                //         onChange={(e) => {
                //           const selectedIndex = e.target.selectedIndex;
                //           if (selectedIndex !== 0) {
                //             const selectedData = humanData[selectedIndex - 1]; // Subtract 1 to account for the 'Human' option
                //             handleHumanClick(selectedData);
                //           } else {
                //             setSelectedHumanData(null); 
                //           }
                //         }}
                //       >
                //         <option>Human</option>
                //         {humanData != null ? (
                //           humanData.map((data, i) => (
                //             <option
                //               key={i}
                //               id={data.location_id}
                //               value={data.name}
                //             >
                //               {data.name} | {data.dob} | {data.dod}
                //             </option>
                //           ))
                //         ) : (
                //           <>
                //             <option id="" value="">
                //               No Data Found
                //             </option>
                //           </>
                //         )}
                //       </select>
                //     </ListItem> :
                //     <ListItem
                //     button
                //     key={subInd}
                //     style={{ marginLeft: '20px' }}
                //     onClick={() => setSelectedTab(subTab.name)}
                //     selected={selectedTab === subTab.name}
                //   >
                //     <ListItemIcon>
                //       {subTab.icon}
                //     </ListItemIcon>
                //     <select
                //       name="pets"
                //       id="pets"
                //       className="form-control"
                //       style={{width:'180px'}}
                //       onChange={(e) => {
                //         const selectedIndex = e.target.selectedIndex;
                //         if (selectedIndex !== 0) {
                //           const selectedData = petsData[selectedIndex - 1]; // Subtract 1 to account for the 'Human' option
                //           handlePetsClick(selectedData);
                //         } else {
                //           // setSelectedHumanData(null);
                //         }
                //       }}
                //     >
                //     <option>Pets</option>
                //       {petsData != null ? (
                //         petsData.map((data, i) => (
                //           <><option
                //             key={i}
                //             id={data.location_id}
                //             value={data.name}
                //           >
                //             {data.name} | {data.dob} | {data.dod}
                //           </option></>
                //         ))
                //       ) : (
                //         <>
                //           <option id="" value="">
                //             No Data Found
                //           </option>
                //         </>
                //       )}
                //     </select>
                //   </ListItem>
                //   ))}
                // </List>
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
        {(selectedTab === "users" && role === 'super_administrator') && (
          <UsersTab />
        )}
        {selectedTab === "lifestones" && (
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
        {selectedTab === "pets" && (
          <div>Pets Tab Content</div>
        )}
        {selectedTab === "status" && (
          <div>Status Tab Content</div>
        )}
        {(selectedTab === "human_memories") && (
          <MemoryTab  memoryTitle={'Human'}/>
        )}
        {(selectedTab === "pets_memories") && (
          <MemoryTab  memoryTitle={'Pets'}/>
        )}

        <CreateMemoryModal
        show={openMemoryModal}
        modalHandler={()=>setOpenMemoryModal(!openMemoryModal)}
        title = {memoryTitle}
        />
      </div>
    </div>
  );
};

export default Admin;
