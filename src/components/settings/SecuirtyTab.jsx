import { useState } from "react";
import toast from "react-hot-toast";
import { FiMonitor, FiSmartphone } from "react-icons/fi";
import { Badge, Button, Card, CardBody, CardTitle, Col, Form, FormFeedback, FormGroup, Input, Label, ListGroup, ListGroupItem, Progress, Row } from "reactstrap";
import ConfirmModal from './../ConfirmModal';

const PASSWORD_FIELDS = [
        {name:"current", label:"Current password", autoComplete: "current-password"},
        {
                name:"next", label:"New password", autoComplete:"new-password"
        },
        {
                name:"confirm", label:"Confirm new password", autoComplete:"new-password"
        },
];

const EMPTY_FORM = {current:"", next:"", confirm:""};
const SESSIONS = [
        {id:1, device:"Chrome on Windows", icon:FiMonitor, lastActive:"Active now", current:true},
        {id:2, device:"Android phone", icon:FiSmartphone, lastActive:"2 days ago", current:false},
]

const validatePasswords =({ current, next, confirm }) => {
  const errors = {};
  if (!current) errors.current = "Current password required";

  if (next.length < 8) errors.next = "At least 8 characters are required";
  else if (!/[A-Za-z]/.test(next) || !/\d/.test(next))
    errors.next = "Must contain both letters and numbers.";
  else if (next === current)
    errors.next = "The new password must be different from the old password.";

  if (confirm !== next) errors.confirm = "The passwords do not match.";
  return errors;
}
const getStrength = (password) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Za-z]/.test(password) && /\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (password.length >= 12) score++;
  return score;
}

const STRENGTH_LABELS = ["Too short", "Weak", "Medium", "Strong", "Very strong"];
const STRENGTH_COLORS = ["danger", "danger", "warning", "info", "success"];


const SecuirtyTab = () => {
        const [form, setForm] = useState(EMPTY_FORM);
        const [errors, setErrors] = useState({});
        const [showPasswords, setShowPasswords] = useState(false);
        const [logoutAllOpen, setLogoutAllOpen] = useState(false);

        const handleChange = (e) =>{
                const {name, value} = e.target;
                setForm({...form, [name]:value});
                if(errors[name]) setErrors({...errors, [name]:undefined})
        }

        const handleSubmit = (e) =>{
                e.preventDefault();
                const foundErrors = validatePasswords(form);
                setErrors(foundErrors);

                if(Object.keys(foundErrors).length > 0) return;
                toast.success("Password Updated (demo)");
                setForm(EMPTY_FORM);
        }

        const strength = getStrength(form.next);
  return (
        <Row className="g-3">
                <Col md={6}>
                        <Card className="settings-card shadow-sm h-100">
                                <CardBody>
                                        <CardTitle tag="h5" className="mb-3" >Change password</CardTitle>
                                        <Form onSubmit={handleSubmit} noValidate>
                                                {PASSWORD_FIELDS.map((field)=> (
                                                        <FormGroup key={field.name}>
                                                                <Label for={field.name}>{field.label}</Label>
                                                                <Input 
                                                                id={field.name}
                                                                name={field.name}
                                                                type={showPasswords ? 'text' : "password"}
                                                                value={form[field.name]}
                                                                onChange={handleChange}
                                                                autoComplete={field.autoComplete}
                                                                invalid={Boolean(errors[field.name])}
                                                                />

                                                                <FormFeedback>{errors[field.name]}</FormFeedback>
                                                                {
                                                                        field.name === "next" && form.next && (
                                                                                <div className="mt-2">
                                                                                        <Progress 
                                                                                        value={(strength / 4) * 100}
                                                                                        color={STRENGTH_COLORS[strength]}
                                                                                        style={{height:6}}
                                                                                        />
                                                                                        <small className="text-muted">
                                                                                                {STRENGTH_LABELS[strength]}
                                                                                        </small>
                                                                                </div>
                                                                        )
                                                                }
                                                        </FormGroup>
                                                ))}

                                                <FormGroup check className="mb-3">
                                                        <Input 
                                                        id="showPasswords"
                                                        type="checkbox"
                                                        checked={showPasswords}
                                                        onChange={()=> setShowPasswords(!showPasswords)}
                                                        />
                                                        <Label check for="showPasswords">Show passwords</Label>
                                                </FormGroup>
                                                <Button color="primary" type="submit" block>Update password</Button>
                                        </Form>
                                </CardBody>
                        </Card>
                </Col>
                <Col md={6}>
                <Card className="settings-card shadow-sm h-100">
                        <CardBody>
                                <CardTitle tag="h5" className="mb-3">Active sessions</CardTitle>
                                <ListGroup flush className="mb-3">
                                        {SESSIONS.map((session)=>{
                                                const Icon = session.icon;
                                                return(
                                                        <ListGroupItem key={session.id} className="d-flex justify-content-between align-items-center px-0">
                                                                <span><Icon className="me-2"/>{session.device}</span>
                                                                {session.current ? (
                                                                        <Badge color="success" pill>This device</Badge>
                                                                ):(
                                                                        <small className="text-muted">{session.lastActive}</small>
                                                                )}
                                                        </ListGroupItem>
                                                )
                                        })}
                                </ListGroup>
                                <Button color="danger" outline onClick={()=> setLogoutAllOpen(true)}>Log out from all devices</Button>
                        </CardBody>
                </Card>
                </Col>
                <ConfirmModal 
                isOpen={logoutAllOpen}
                title="Log out from all devices"
                message="You will be logged out of all devices. You will need to log in again."
                confirmText="Log out everywhere"
                confirmColor="danger"
                onConfirm={() =>{
                        toast.success("Log out from all devices (demo)");
                        setLogoutAllOpen(false)
                }}
                onCancel={()=> setLogoutAllOpen(false)}
                />
        </Row>
  )
}

export default SecuirtyTab