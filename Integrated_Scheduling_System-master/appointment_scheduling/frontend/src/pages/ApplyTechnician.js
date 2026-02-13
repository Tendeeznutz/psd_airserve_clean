import React, { useState } from 'react';
import { Tabs, message, Result, Button } from 'antd';
import { Link } from 'react-router-dom';
import PersonalDetailsForm from '../components/hiring/PersonalDetailsForm';
import BankInfoForm from '../components/hiring/BankInfoForm';

const { TabPane } = Tabs;

function ApplyTechnician() {
    const [activeTab, setActiveTab] = useState('1');
    const [applicationSubmitted, setApplicationSubmitted] = useState(false);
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
        id: null,
        applicationStatus: 'personal_details',
        nricPhotoFront: null,
        nricPhotoBack: null
    });

    const handleTabChange = (key) => {
        if (applicationSubmitted) return;
        if (key === '2' && !applicationData.personalDetailsConfirmed) {
            message.warning('Please confirm personal details first');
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
        const prevTab = (parseInt(activeTab) - 1).toString();
        setActiveTab(prevTab);
    };

    const handleBankInfoSubmit = () => {
        setApplicationSubmitted(true);
    };

    if (applicationSubmitted) {
        return (
            <div className="container mx-auto p-6 max-w-2xl">
                <Result
                    status="success"
                    title="Application Submitted Successfully!"
                    subTitle="Your technician application has been submitted. A coordinator will review your application and contact you once approved. You can check your email for updates."
                    extra={[
                        <Link key="login" to="/login">
                            <Button type="primary" size="large">
                                Back to Login
                            </Button>
                        </Link>,
                        <Link key="apply" to="/apply-technician">
                            <Button size="large" style={{ marginLeft: 8 }}>
                                Submit Another Application
                            </Button>
                        </Link>
                    ]}
                />
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-2">Apply as Technician</h1>
            <p className="text-gray-600 mb-6">
                Fill in your details to apply. A coordinator will review your application and approve it.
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
                        isSelfApply={true}
                    />
                </TabPane>

                <TabPane tab="2. Bank Information" key="2" disabled={!applicationData.personalDetailsConfirmed}>
                    <BankInfoForm
                        applicationData={applicationData}
                        updateApplicationData={updateApplicationData}
                        moveToNextTab={moveToNextTab}
                        moveToPreviousTab={moveToPreviousTab}
                        isSelfApply={true}
                        onSuccess={handleBankInfoSubmit}
                    />
                </TabPane>
            </Tabs>

            <div className="mt-6 text-center">
                <p className="text-gray-500">
                    Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Sign in</Link>
                </p>
            </div>
        </div>
    );
}

export default ApplyTechnician;
