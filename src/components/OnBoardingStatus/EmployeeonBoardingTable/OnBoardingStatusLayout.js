// components/OnBoardingStatus/EmployeeonBoardingTable/OnBoardingStatusLayout.js

import React, { useState, useRef, useEffect, useMemo } from "react";
import styles from "./OnBoardingStatusLayout.module.css";
import { useLocation } from "react-router-dom";
import leftarrow from "../../../assets/onboarding_status_table/leftarrow.svg";
import filtericon from "../../../assets/onboarding_status_table/filtericon.svg";
import SearchBox from "../../../widgets/Searchbox/Searchbox";
import { searchicon } from "../../../assets/onboarding_status_table/searchicon";
import Button from "../../../widgets/Button/Button";
import GenericNavTabs from "../../../widgets/NavTabs/GenericNavTabs";
import StatusFilterPopup from "../../OnBoardingStatus/EmployeeonBoardingTable/StatusFilterPopup/StatusFilterPopup";
import plusIcon from "../../../assets/onboarding_status_table/PlusIconForOnboardNewEmployee.svg";

import OnBoardingStatusTable from "./OnBoardingStatusTable";
import SkillTestApprovalTable from "../EmployeeonBoardingTable/SkillTestApproval/SkillTestApprovalTable";

const OnBoardingStatusLayout = ({ role, onEmployeeSelect }) => {
  const { filterOptions } = useMemo(() => {
    const options = [
      "Completed", "Incomplete", "Pending With CO", "Pending With DO",
      "Skill Test Approval", "Skill Test Approved", "Rejected", "Left"
    ];
    return { filterOptions: options };
  }, [role]);

  const location = useLocation();
  const [searchValue, setSearchValue] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");

  const getBasePath = () => {
    let basePath = location.pathname;
    const tabSegments = ['/onboarding', '/skillTest'];
    for (const segment of tabSegments) {
      if (basePath.endsWith(segment)) {
        basePath = basePath.slice(0, -segment.length);
        break;
      }
    }
    return basePath;
  };

  const basePath = getBasePath();

  const getActiveTabFromPath = () => {
    const pathname = location.pathname;
    if (pathname.endsWith('/agreements')) return 'agreements';
    if (pathname.endsWith('/skillTest')) return 'skillTest';
    return 'onboarding'; // default
  };

  const activeTab = getActiveTabFromPath();

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
    setShowFilter(false);
  };

  const handleClearFilter = () => setSelectedStatus("");
  const handleSearchChange = (newValue) => setSearchValue(newValue);
  const handleFilterClose = () => setShowFilter(false);

  return (
    <div className={styles.container}>
      {/* 🔹 Header Section */}
      <div className={styles.header}>
        <figure>
          <img src={leftarrow} alt="Back" className={styles.arrowIcon} />
          <figcaption>Onboarding Status</figcaption>
        </figure>
        <Button
          buttonname="Onboard New Employee"
          lefticon={<img src={plusIcon} alt="Plus" />}
          variant="primary"
          onClick={() => {
            console.log("Onboard New Employee clicked");
          }}
        />
      </div>

      {/* 🔹 Tabs Section */}
      {role === "CO" && (
        <div className={styles.tabsContainer}>
          <GenericNavTabs
            tabs={[
              { id: 1, label: "Onboarding Status", path: basePath + "/onboarding" },
              { id: 2, label: "Skill Test Approval", path: basePath + "/skillTest" },
            ]}
          />
        </div>
      )}

      {/* 🔹 Search + Filter Row */}
      <div className={styles.filterRow}>
        <div>
          {selectedStatus && (
            <div
              className={`${styles.filterBadge} ${selectedStatus === "Completed"
                ? styles.completedBadge
                : selectedStatus === "Incomplete"
                  ? styles.incompleteBadge
                  : selectedStatus === "Pending With CO"
                    ? styles.pendingWithCOBadge
                    : selectedStatus === "Pending With DO"
                      ? styles.pendingWithDOBadge
                      : selectedStatus.includes("Pending")
                        ? styles.pendingBadge
                        : selectedStatus === "Skill Test Approval"
                          ? styles.skillTestApprovalBadge
                          : selectedStatus === "Skill Test Approved"
                            ? styles.skillTestApprovedBadge
                            : selectedStatus === "Rejected"
                              ? styles.rejectedBadge
                              : selectedStatus === "Left"
                                ? styles.leftBadge
                                : styles.allBadge
                }`}
            >
              <span className={styles.closeIcon} onClick={handleClearFilter}>
                &times;
              </span>
              {selectedStatus}
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div className={styles.searchWrapper}>
            <SearchBox
              searchicon={searchicon}
              placeholder="Search for anything"
              width="320px"
              onValueChange={handleSearchChange}
            />
          </div>
          <figure
            className={styles.filterFigure}
            onClick={() => setShowFilter((prev) => !prev)}
          >
            <img src={filtericon} alt="Filter" className={styles.filterIcon} />
            <figcaption>Status</figcaption>
            {selectedStatus && <span className={styles.redDot}></span>}
          </figure>
          <StatusFilterPopup
            open={showFilter}
            filterOptions={filterOptions}
            selectedStatus={selectedStatus}
            onStatusChange={handleStatusChange}
            onClose={handleFilterClose}
            onApply={handleStatusChange}
          />
        </div>
      </div>

      {/* 🔹 Table Rendering Logic */}
      {/* A DO will only see the main Onboarding table. */}
      {role === 'DO' &&
        <OnBoardingStatusTable
          selectedStatus={selectedStatus}
          role={role}
          // Pass a default 'onboarding' type
          onEmployeeSelect={(row) => onEmployeeSelect(row, 'onboarding')}
        />
      }

      {/* A CO will see content based on the active tab. */}
      {(role === 'CO' && activeTab === 'onboarding') &&
        <OnBoardingStatusTable
          selectedStatus={selectedStatus}
          role={role}
          // Pass 'onboarding' type
          onEmployeeSelect={(row) => onEmployeeSelect(row, 'onboarding')}
        />
      }
      {(role === 'CO' && activeTab === 'skillTest') &&
        <SkillTestApprovalTable
          selectedStatus={selectedStatus}
          role={role}
          // Pass 'skillTest' type
          onEmployeeSelect={(row) => onEmployeeSelect(row, 'skillTest')}
        />
      }
    </div>
  );
};
export default OnBoardingStatusLayout;