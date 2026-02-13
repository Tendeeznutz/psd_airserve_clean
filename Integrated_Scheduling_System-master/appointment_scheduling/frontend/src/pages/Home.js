import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ReportIssues from '../pages/ReportIssues';
import { Box, ListItemIcon, MenuItem } from '@mui/material';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import { PageviewRounded, CancelOutlined } from '@mui/icons-material';
import { MailOutlined } from '@ant-design/icons';
import { Badge, Modal, message, Checkbox } from 'antd';

const CANCELLATION_POLICY = `CANCELLATION POLICY
• You may cancel appointments at any time.
• Cancelling within 30 minutes of your appointment incurs a $15 short-notice fee.
• You have 3 free cancellations per month. Additional cancellations are $20 each.
• Penalties are added to your next payment.
• By cancelling, you acknowledge this policy.`;

function Home() {
    const customer_id = localStorage.getItem("customers_id");
    const navigate = useNavigate();
    const [appointmentList, setAppointmentList] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [tcAccepted, setTcAccepted] = useState(false);

    const goToReportIssues = () => {
        navigate('/customer/ReportIssues');
    }

    const goToMailbox = () => {
        navigate('/customer/mailbox');
    }

    const getPenaltyWarning = (appointmentStartTime, penaltySummary) => {
        const now = Math.floor(Date.now() / 1000);
        const minutesUntil = (appointmentStartTime - now) / 60;
        const warnings = [];
        if (minutesUntil < 30) {
            warnings.push(`Short-notice cancellation (within 30 mins): $15 fee will apply.`);
        }
        if (penaltySummary && penaltySummary.remaining_free_cancellations <= 0) {
            warnings.push(`You have reached your monthly limit. $20 fee will apply.`);
        } else if (penaltySummary && penaltySummary.remaining_free_cancellations <= 2) {
            warnings.push(`Warning: ${penaltySummary.remaining_free_cancellations} free cancellation(s) left this month.`);
        }
        return warnings.length > 0 ? warnings.join(' ') : null;
    };

    const [cancelModalOpen, setCancelModalOpen] = useState(false);
    const [cancelTarget, setCancelTarget] = useState(null);
    const [penaltySummary, setPenaltySummary] = useState(null);

    const handleCancelClick = async (appointmentId, appointmentStartTime) => {
        setTcAccepted(false);
        setCancelTarget({ appointmentId, appointmentStartTime });
        setCancelModalOpen(true);
        try {
            const res = await axios.get(
                `${process.env.REACT_APP_BACKEND_URL || 'http://127.0.0.1:8000'}/api/customer/appointments/penalty-status/`,
                { params: { customerId: customer_id } }
            );
            setPenaltySummary(res.data);
        } catch (e) {
            setPenaltySummary(null);
        }
    };

    const handleCancelConfirm = async () => {
        if (!cancelTarget || !tcAccepted) return;
        try {
            await axios.patch(
                `${process.env.REACT_APP_BACKEND_URL || 'http://127.0.0.1:8000'}/api/customer/appointments/${cancelTarget.appointmentId}/`,
                {
                    appointmentStatus: '4',
                    cancellationReason: 'Cancelled by customer',
                    cancelledBy: 'customer'
                }
            );
            message.success('Appointment cancelled successfully');
            const response = await getAllAppointments();
            setAppointmentList(response.data);
            setCancelModalOpen(false);
            setCancelTarget(null);
        } catch (error) {
            console.error('Error cancelling appointment:', error);
            message.error('Failed to cancel appointment. Please try again.');
        }
    };

    const penaltyWarning = cancelTarget && penaltySummary
        ? getPenaltyWarning(cancelTarget.appointmentStartTime, penaltySummary)
        : null;

    const fetchUnreadCount = async () => {
        try {
            const response = await axios.get(
                `${process.env.REACT_APP_BACKEND_URL || 'http://127.0.0.1:8000'}/api/customer/messages/unread-count/`,
                {
                    params: {
                        recipientId: customer_id,
                        recipientType: 'customer'
                    }
                }
            );
            setUnreadCount(response.data.unreadCount);
        } catch (error) {
            console.error('Error fetching unread count:', error);
        }
    };
    
    const getAllAppointments = () => {
        try {
            const allAppointmentResponse = axios.get(`${process.env.REACT_APP_BACKEND_URL || 'http://127.0.0.1:8000'}/api/customer/appointments/?customerId=${customer_id}`);
            return allAppointmentResponse;
        } catch (error) {
            console.error(error.message);
        }
    }

    // Function to convert Unix timestamp to formatted date string
    function formatUnixTimestamp(unixTimestamp) {
        // Convert Unix time to milliseconds

        // Create a new Date object
        const date = new Date(unixTimestamp*1000);

        // Format the date as a string without seconds
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    }

    useEffect(() => {
        if (!customer_id) {
            navigate('/error');
        } else {
            getAllAppointments().then((response) => { setAppointmentList(response.data) });
            fetchUnreadCount();
        }
    }, []);

    const appointmentColumn = useMemo(() => [
        {
            id: 'appointment',
            header: 'Appointments',
            columns: [
                {
                    accessorKey: 'appointmentStartTime',
                    header: 'Appointment Date/Time',
                    size: 150,
                    Cell: ({ row }) => (
                        formatUnixTimestamp(row.original.appointmentStartTime) + " " + formatUnixTimestamp(row.original.appointmentEndTime)
                    )
                },
                {
                    accessorKey: 'display.airconToService',
                    header: 'Aircon to be serviced',
                    size: 150
                },
                {
                    accessorKey: 'customerFeedback',
                    header: 'Feedback',
                    size: 150,
                    Cell: ({ row }) => (
                        row.original.customerFeedback ? row.original.customerFeedback : "No feedback"
                    )
                },
                {
                    accessorKey: 'display.technicianName',
                    header: 'Technician',
                    size: 150,
                    Cell: ({ row }) => (
                        row.original.display.technicianName ? row.original.display.technicianName : "No technician assigned"
                    )
                },
                {
                    accessorKey: 'display.technicianRating',
                    header: 'Tech Rating',
                    size: 100,
                    Cell: ({ row }) => (
                        row.original.display?.technicianRating != null
                            ? `${Number(row.original.display.technicianRating).toFixed(1)} ★`
                            : '-'
                    )
                },
                {
                    accessorKey: 'display.paymentMethod',
                    header: 'Payment Method',
                    size: 150
                },
                {
                    accessorKey: 'display.appointmentStatus',
                    header: 'Status',
                    size: 150,
                    Cell: ({ row }) => (
                        <Box
                        component="span"
                        sx={(theme) => ({
                            backgroundColor:
                            row.original.display.appointmentStatus == "Pending" ? 
                            theme.palette.warning.main : row.original.display.appointmentStatus == "Completed"
                            ? theme.palette.success.main : row.original.display.appointmentStatus == "Confirmed" 
                            ? theme.palette.info.main : theme.palette.error.main,
                            borderRadius: '0.25rem',
                            color: '#fff',
                            maxWidth: '9ch',
                            p: '0.25rem'
                        })} 
                        >
                            {row.original.display.appointmentStatus}
                        </Box>
                    )
                }
            ]
        }
    ],
    [])

    const apptTable = useMaterialReactTable({
        columns: appointmentColumn,
        data: appointmentList,
        initialState: {
            showGlobalFilter: true,
            density: 'spacious',
            columnPinning: {
                right: ['mrt-row-actions']
            },
        },
        enableRowActions: true,
        renderRowActionMenuItems: ({ closeMenu, row}) => {
            const status = row.original.appointmentStatus;
            // Can cancel anytime if status is Pending (1) or Confirmed (2) - penalty may apply
            const canCancel = status === '1' || status === '2';

            const menuItems = [
                <MenuItem
                    key={0}
                    onClick={() => {
                        navigate('/customer/appointmentDetail?id=' + row.original.id);
                        closeMenu();
                    }}
                    sx={{ m: 0 }}
                >
                    <ListItemIcon>
                        <PageviewRounded/>
                    </ListItemIcon>
                    View
                </MenuItem>
            ];

            if (canCancel) {
                menuItems.push(
                    <MenuItem
                        key={1}
                        onClick={() => {
                            handleCancelClick(row.original.id, row.original.appointmentStartTime);
                            closeMenu();
                        }}
                        sx={{ m: 0, color: 'error.main' }}
                    >
                        <ListItemIcon>
                            <CancelOutlined color="error"/>
                        </ListItemIcon>
                        Cancel Appointment
                    </MenuItem>
                );
            }

            return menuItems;
        }
    })

    return (
        
        <div className="container mx-auto p-4">

            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold mb-4">Appointments</h1>
                <div className="flex gap-3">
                    <button
                        onClick={goToMailbox}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                    >
                        <MailOutlined style={{ fontSize: '18px' }} />
                        Messages
                        {unreadCount > 0 && (
                            <Badge count={unreadCount} />
                        )}
                    </button>
                    <button
                        onClick={goToReportIssues}
                        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
                    >
                        Report Issues
                    </button>
                </div>
            </div>
            <h1 className="text-2xl font-semibold mb-4">Upcoming Appointments</h1>
            <MaterialReactTable table={apptTable}/>

            <Modal
                title="Cancel Appointment"
                open={cancelModalOpen}
                onOk={handleCancelConfirm}
                onCancel={() => { setCancelModalOpen(false); setCancelTarget(null); }}
                okText="Yes, Cancel"
                cancelText="No, Keep It"
                okButtonProps={{ disabled: !tcAccepted, danger: true }}
                width={480}
            >
                {cancelTarget && (
                    <>
                        <p className="mb-3">Are you sure you want to cancel this appointment?</p>
                        {penaltyWarning && (
                            <div className="mb-3 p-3 bg-amber-50 border border-amber-200 rounded text-amber-800 text-sm">
                                {penaltyWarning}
                            </div>
                        )}
                        <div className="mb-3 p-3 bg-gray-50 rounded text-sm whitespace-pre-wrap">{CANCELLATION_POLICY}</div>
                        <Checkbox checked={tcAccepted} onChange={(e) => setTcAccepted(e.target.checked)}>
                            I have read and accept the cancellation policy
                        </Checkbox>
                    </>
                )}
            </Modal>
        </div>
    );
}

export default Home;
