// File: EmployeeModuleContainer.js

import React, { useState } from "react";
import EmployeeOnboardingHeader from "../../components/EmployeeModuleHeaderComponent/EmployeeOnboardingHeader";
import OnBoardingEmployeeNav from "../../components/OnBoardingStatus/OnBoardingEmployeeNav/OnBoardingEmployeeNav";
import AddSalaryDetails from "../../components/OnBoardingStatus/EmployeeNavOverview/AddSalaryDetails";
import EmployeeChecklist from "../../components/OnBoardingStatus/DOChecklist/EmployeeChecklist";
import EmployeeProfileContainer from "../EmployeeProfileContainer/EmployeeProfileConytainer";
import OnBoardingStatusLayout from "../../components/OnBoardingStatus/EmployeeonBoardingTable/OnBoardingStatusLayout";
// import ProfessionalSkillTestApproval from "../../components/SkillTestProfileCard/ProfessionalSkillTestApproval/ProfessionalSkillTestApproval";
import SkillTestApprovalHeader from "../../components/SkillTestProfileCard/SkillTestApprovalHeader";
import Styles from "./EmployeeModuleConatiner.module.css";

const EmployeeModuleContainer = ({ role }) => {
    const [currentView, setCurrentView] = useState("table");
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [lastOnboardingStep, setLastOnboardingStep] = useState(0);

    // --- State Flow Constants ---
    const isDO = role === "DO";
    const totalSteps = isDO ? 3 : 2; 

    // *** MODIFIED ***: Accepts 'type' to determine flow (onboarding or skillTest)
    const handleEmployeeSelect = (employee, type) => {
        setSelectedEmployee(employee);
        
        if (type === 'skillTest') {
            setCurrentView("skillTestDetail"); // Route to new dedicated approval view
        } else {
            setCurrentView("onboarding"); // Route to existing onboarding flow
        }
    };

    const handleFinishOnboarding = (lastStepIndex) => {
        setLastOnboardingStep(lastStepIndex);

        if (isDO) setCurrentView("salary");
        else setCurrentView("checklist");
    };

    const handleSalarySubmitComplete = () => {
        setCurrentView("checklist");
    };

    const handleBackToTable = () => {
        setSelectedEmployee(null); // Clear selected employee when going back to table
        setCurrentView("table");
    }
    const handleBackToOnboarding = () => setCurrentView("onboarding");
    const handleBackToSalary = () => setCurrentView("salary");
    // *** NEW ***: Handler to go back from the Skill Test Approval page
    const handleBackFromSkillTest = () => handleBackToTable(); 

    const checklistOnBack = isDO ? handleBackToSalary : handleBackToOnboarding;

    // --- Subheading based on current view ---
    const getSubHeading = () => {
        switch (currentView) {
            case "onboarding":
                return "Employee Preview";
            case "salary":
                return "Add Salary Details";
            case "checklist":
                return "CheckList";
            case "skillTestDetail":
                return "Skill Test Approval"; // This won't be displayed, but kept for consistency
            default:
                return "Employee Preview";
        }
    };
    
    // *** NEW ***: Function to determine the main title
    const getMainTitle = () => {
        if (currentView === "skillTestDetail") {
            return "Professional Skill Test Approval";
        }
        return "New Employee Onboarding"; 
    };

    // --- Step Index for Header ---
    const getCurrentStep = () => {
        switch (currentView) {
            case "onboarding":
                return 1;
            case "salary":
                return 2;
            case "checklist":
                return isDO ? 3 : 2;
            case "skillTestDetail": 
                return 0; // Skill Test Detail is outside the main step flow
            default:
                return 0;
        }
    };

    // --- RENDER VIEWS ---

    // RENDER 1: Show the Table Layout
    if (currentView === "table") {
        return (
            <div className={Styles.widthpptable}>
                <OnBoardingStatusLayout 
                    role={role} 
                    onEmployeeSelect={handleEmployeeSelect} // Pass updated handler
                />
            </div>
        );
    }
    
    // *** RENDER 2: Show the Skill Test Detail Page ***
    if (currentView === "skillTestDetail") {
        return (
             <div className={Styles.widthpp}>
                <div className={Styles.moduleWrapper}>
                    {/* *** MODIFIED: Use the dedicated header component *** */}
                    <SkillTestApprovalHeader onBack={handleBackFromSkillTest} />
                    </div>
                </div>
        );
    }

    // RENDER 3: Show the Onboarding/Salary/Checklist Flow (Existing Logic)
    return (
        <div className={Styles.widthpp}>
            <div className={Styles.moduleWrapper}>
                <EmployeeOnboardingHeader
                    mainTitle={getMainTitle()} 
                    step={getCurrentStep()}
                    totalSteps={totalSteps}
                    subHeading={getSubHeading()}
                    onBack={
                        currentView === "onboarding"
                            ? handleBackToTable
                            : currentView === "salary"
                            ? handleBackToOnboarding
                            : checklistOnBack
                    }
                />

                <div className={Styles.mainContainer}>
                    <EmployeeProfileContainer employee={selectedEmployee} />

                    <div className={Styles.navSection}>
                        {currentView === "onboarding" && (
                            <OnBoardingEmployeeNav
                                onFinish={handleFinishOnboarding}
                                role={role}
                                initialStep={lastOnboardingStep}
                                onBack={handleBackToTable}
                            />
                        )}

                        {currentView === "salary" && isDO && (
                            <AddSalaryDetails
                                onBack={handleBackToOnboarding}
                                onSubmitComplete={handleSalarySubmitComplete}
                            />
                        )}

                        {currentView === "checklist" && (
                            <EmployeeChecklist onBack={checklistOnBack} role={role} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeModuleContainer;