import { FiArrowLeft, FiShield, FiUser } from "react-icons/fi";
import AccountTab from "../components/settings/AccountTab";
import SecuirtyTab from "../components/settings/SecuirtyTab";
import "../styles/settings.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button, Container, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";


const TABS = [
        {id:"account", label:"Account", icon: FiUser, component:AccountTab},
        {id:"security", label:"Secuirty", icon: FiShield, component:SecuirtyTab}
]

const Settings = () => {
        const navigate = useNavigate();
        const location = useLocation();

        const requestedTab = location.state?.tab;
        const isValidTab = TABS.some((tab)=> tab.id === requestedTab);
        const [activeTab, setActiveTab] = useState(isValidTab ? requestedTab : "account");

        useEffect(()=>{
                if(isValidTab) setActiveTab(requestedTab);
        },[location.key])

        const handleBack = () =>{
                if(location.key === "default") navigate('/');
                else navigate(-1);
        }
  return (
        <Container className="py-4">
                <Button color="link" className="p-0 mb-3 text-decoration-none" onClick={handleBack}>
                        <FiArrowLeft className="me-1"/> Back
                </Button>
                <h4 className="mb-3">Settings</h4>
                <Nav tabs className="settings-tabs mb-3">
                        {TABS.map((tab)=>{
                                const Icon = tab.icon;
                                return(
                                        <NavItem key={tab.id}>
                                                <NavLink active={activeTab === tab.id} onClick={()=> setActiveTab(tab.id)}>
                                                        <Icon className="me-1"/> {tab.label}
                                                </NavLink>
                                        </NavItem>
                                )
                        })}
                </Nav>

                <TabContent activeTab={activeTab}>
                        {TABS.map((tab)=> {
                                const TabComponent = tab.component;
                                return (
                                        <TabPane tabId={tab.id} key={tab.id}>
                                                {activeTab === tab.id && <TabComponent />}
                                        </TabPane>
                                )
                        })}
                </TabContent>
        </Container>
  )
}

export default Settings