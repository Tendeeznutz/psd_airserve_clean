import React, { useState, useEffect } from 'react';
import { Tabs, message, List, Card, Button, Badge, Empty } from 'antd';
import { UserAddOutlined, FileTextOutlined } from '@ant-design/icons';
import axios from 'axios';
import PersonalDetailsForm from '../components/hiring/PersonalDetailsForm';
import BankInfoForm from '../components/hiring/BankInfoForm';
import CoordinatorApprovalForm from '../components/hiring/CoordinatorApprovalForm';

const { TabPane } = Tabs;

const API_BASE = `${process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000'}/api/coordinator/hiring-applications`;

function TechnicianHiring() {
    const [viewMode, setViewMode] = useState('list'); // 'list' | 'approve' | 'create'
    const [pendingApplications, setPendingApplications] = useState([]);
    const [loadingList, setLoadingList] = useState(true);
    const [selectedApplication, setSelectedApplication] = useState(null);
    const [activeTab, setActiveTab] = useState('1');
    const [applicationData, setApplicationData] = useState({
        applicantName: '',
        nric: '',
        citizenship: '',
        applicantAddress: '',
        applicantPostalCode: '',
        applicantPhone: '',
        applicantEmail: '',
        workExperience: '',
        resumeFile: null,
        resumeFileName: '',
        hasCriminalRecord: false,
        criminalRecordDetails: '',
        personalDetailsConfirmed: false,
        bankName: '',
        bankAccountNumber: '',
        bankAccountHolderName: '',
        bankInfoConfirmed: false,
        payRate: '',
        coordinatorId: '',
        coordinatorNotes: '',
        coordinatorApproved: false,
        id: null,
        applicationStatus: 'personal_details',
        applicationSource: 'coordinator_invited',
        race: '',
        languagesSpoken: '',
        previousEmployer: '',
        lastEmployedYear: null,
        lastDrawnSalary: null,
        nextOfKinName: '',
        nextOfKinContact: '',
        nextOfKinRelationship: '',
        isMedicallyFit: false,
        profilePhotoFileName: '',
        nricPhotoFront: null,
        nricPhotoBack: null
    });

    const fetchPendingApplications = async () => {
        setLoadingList(true);
        try {
            const response = await axios.get(`${API_BASE}/?applicationStatus=coordinator_review`);
            setPendingApplications(response.data ?? []);
        } catch (error) {
            console.error('Error fetching pending applications:', error);
            setPendingApplications([]);
        } finally {
            setLoadingList(false);
        }
    };

    useEffect(() => {
        fetchPendingApplications();
    }, []);

    const handleSelectApplication = (app) => {
        setSelectedApplication(app);
        setApplicationData({
            ...applicationData,
            ...app,
            id: app.id
        });
        setViewMode('approve');
    };

    const handleBackToList = () => {
        setViewMode('list');
        setSelectedApplication(null);
        fetchPendingApplications();
    };

    const handleStartHireNew = () => {
        setViewMode('create');
        setActiveTab('1');
        setApplicationData({
            applicantName: '',
            nric: '',
            citizenship: '',
            applicantAddress: '',
            applicantPostalCode: '',
            applicantPhone: '',
            applicantEmail: '',
            workExperience: '',
            resumeFile: null,
            resumeFileName: '',
            hasCriminalRecord: false,
            criminalRecordDetails: '',
            personalDetailsConfirmed: false,
            bankName: '',
            bankAccountNumber: '',
            bankAccountHolderName: '',
            bankInfoConfirmed: false,
            payRate: '',
            coordinatorId: '',
            coordinatorNotes: '',
            coordinatorApproved: false,
            id: null,
            applicationStatus: 'personal_details',
            applicationSource: 'coordinator_invited',
            race: '',
            languagesSpoken: '',
            previousEmployer: '',
            lastEmployedYear: null,
            lastDrawnSalary: null,
            nextOfKinName: '',
            nextOfKinContact: '',
            nextOfKinRelationship: '',
            isMedicallyFit: false,
            profilePhotoFileName: '',
            nricPhotoFront: null,
            nricPhotoBack: null
        });
    };

    const handleTabChange = (key) => {
        if (applicationData.bankInfoConfirmed && parseInt(key) < 3) {
            message.warning('Cannot go back once application is submitted for coordinator review');
            return;
        }
        if (key === '2' && !applicationData.personalDetailsConfirmed) {
            message.warning('Please confirm personal details first');
            return;
        }
        if (key === '3' && !applicationData.bankInfoConfirmed) {
            message.warning('Please confirm bank information first');
            return;
        }
        setActiveTab(key);
    };

    const updateApplicationData = (newData) => {
        setApplicationData(prev => ({ ...prev, ...newData }));
    };

    const moveToNextTab = () => {
        const nextTab = (parseInt(activeTab) + 1).toString();
        setActiveTab(nextTab);
    };

    const moveToPreviousTab = () => {
        if (applicationData.bankInfoConfirmed) {
            message.warning('Cannot go back once application is submitted for coordinator review');
            return;
        }
        const prevTab = (parseInt(activeTab) - 1).toString();
        setActiveTab(prevTab);
    };

    const handleApprovalComplete = () => {
        handleBackToList();
    };

    // View: Pending applications list
    if (viewMode === 'list') {
        return (
            <div className="container mx-auto p-6">
                <h1 className="text-3xl font-bold mb-2">Technician Hiring</h1>
                <p className="text-gray-600 mb-6">
                    Review pending applications or hire a new technician directly.
                </p>

                <div className="mb-6">
                    <Button
                        type="primary"
                        size="large"
                        icon={<UserAddOutlined />}
                        onClick={handleStartHireNew}
                    >
                        Hire New Technician (Enter Details)
                    </Button>
                </div>

                <Card title={
                    <span>
                        <FileTextOutlined className="mr-2" />
                        Pending Applications
                        {pendingApplications.length > 0 && (
                            <Badge count={pendingApplications.length} style={{ marginLeft: 8 }} />
                        )}
                    </span>
                }>
                    {loadingList ? (
                        <div className="py-8 text-center text-gray-500">Loading...</div>
                    ) : pendingApplications.length === 0 ? (
                        <Empty
                            description="No pending applications"
                            image={Empty.PRESENTED_IMAGE_SIMPLE}
                        >
                            <p className="text-gray-500 mb-4">
                                Applications from technicians who self-applied or from your hiring flow will appear here.
                            </p>
                        </Empty>
                    ) : (
                        <List
                            itemLayout="horizontal"
                            dataSource={pendingApplications}
                            renderItem={(app) => (
                                <List.Item
                                    actions={[
                                        <Button key="review" type="primary" onClick={() => handleSelectApplication(app)}>
                                            Review & Approve
                                        </Button>
                                    ]}
                                >
                                    <List.Item.Meta
                                        title={
                                            <span>
                                                {app.applicantName}
                                                {app.applicationSource === 'self_applied' && (
                                                    <Badge status="processing" text="Self-applied" style={{ marginLeft: 8, fontSize: 12 }} />
                                                )}
                                            </span>
                                        }
                                        description={
                                            <span>
                                                {app.applicantEmail} • {app.applicantPhone} • NRIC: {app.nric}
                                            </span>
                                        }
                                    />
                                </List.Item>
                            )}
                        />
                    )}
                </Card>
            </div>
        );
    }

    // View: Approve selected application
    if (viewMode === 'approve' && selectedApplication) {
        return (
            <div className="container mx-auto p-6">
                <Button type="link" onClick={handleBackToList} className="mb-4">
                    ← Back to Pending Applications
                </Button>
                <CoordinatorApprovalForm
                    applicationData={applicationData}
                    onComplete={handleApprovalComplete}
                />
            </div>
        );
    }

    // View: Create new application (coordinator-initiated)
    return (
        <div className="container mx-auto p-6">
            <Button type="link" onClick={handleBackToList} className="mb-4">
                ← Back to Pending Applications
            </Button>
            <h1 className="text-3xl font-bold mb-6">Hire New Technician</h1>
            <p className="text-gray-600 mb-6">
                Enter the applicant's details. After bank information, you will approve and create the technician account.
            </p>

            <Tabs
                activeKey={activeTab}
                onChange={handleTabChange}
                type="card"
                size="large"
            >
                <TabPane tab="1. Personal Details" key="1">
                    <PersonalDetailsForm
                        applicationData={applicationData}
                        updateApplicationData={updateApplicationData}
                        moveToNextTab={moveToNextTab}
                        isSelfApply={false}
                    />
                </TabPane>

                <TabPane tab="2. Bank Information" key="2" disabled={!applicationData.personalDetailsConfirmed}>
                    <BankInfoForm
                        applicationData={applicationData}
                        updateApplicationData={updateApplicationData}
                        moveToNextTab={moveToNextTab}
                        moveToPreviousTab={moveToPreviousTab}
                        isSelfApply={false}
                    />
                </TabPane>

                <TabPane tab="3. Coordinator Approval" key="3" disabled={!applicationData.bankInfoConfirmed}>
                    <CoordinatorApprovalForm
                        applicationData={applicationData}
                        onComplete={handleBackToList}
                    />
                </TabPane>
            </Tabs>
        </div>
    );
}

export default TechnicianHiring;
