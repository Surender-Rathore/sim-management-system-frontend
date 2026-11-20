import { useRef, useState } from 'react';
import { MOCK_USER } from './../../data/mockUser';
import toast from 'react-hot-toast';
import { Button, Card, CardBody, Col, Form, FormFeedback, FormGroup, FormText, Input, Label, Row } from 'reactstrap';
import UserAvatar from './../UserAvatars';
import { FiUpload } from 'react-icons/fi';
import { maskCnic } from '../../utils/userFormat';





const TEXT_FIELDS = [
        {name:"name", label:"Full name", type:"text"},
        {name:"email", label:"Email", type:"email"},
        {name:"phone", label:"Phone", type:"text"},
]
const MAX_PHOTO_MB = 2;
const validateAccount = ({ name, email, phone }) => {
  const errors = {};
  if (!name.trim()) errors.name = "Naam zaroori hai";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Email sahi likhein";
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) errors.phone = "Phone 7 se 15 digits ka hona chahiye";
  return errors;
}

const AccountTab = () => {
        const user = MOCK_USER;
        const [form, setForm] = useState({name:user.name, email:user.email, phone: user.phone});
        const [errors, setErrors] = useState({});
        const [photoPreview, setPhotoPreview] = useState(user.avatarUrl);

        const fieldInputRef = useRef(null);
        const handleChange = (e) =>{
                const {name, value} = e.target;
                setForm({...form, [name]:value});
                if(errors[name]) setErrors({...errors, [name]:undefined});
        }

        const handlePhotoChange = (e) =>{
                const file = e.target.files[0];
                if(!file) return;

                if(!file.type.startsWith("image/")){
                        toast.error("Please choose only image file");
                        return;
                }

                if(file.size > MAX_PHOTO_MB * 1024 * 1024){
                        toast.error(`The photo must be smaller than ${MAX_PHOTO_MB} MB`);
                        return;
                }

                if(photoPreview && photoPreview.startsWith("blob:")) URL.revokeObjectURL(photoPreview);
                setPhotoPreview(URL.createObjectURL(file));
        }

        const handleSubmit = (e) =>{
                e.preventDefault();
                const foundErrors = validateAccount(form);
                setErrors(foundErrors);
                if(Object.keys(foundErrors).length > 0) return;

                toast.success("Changes saved(demo).");
        }

        const handleReset = () =>{
                setForm({name:user.name, email:user.email, phone:user.phone});
                setErrors({});
                setPhotoPreview(user.avatarUrl);
        }
        return (
                <Card className='settings-card shadow-sm'>
                        <CardBody>
                                <div className='d-flex align-items-center gap-3 mb-4 flex-wrap'>
                                        <UserAvatar name={form.name || user.name} src={photoPreview} size={72}/>
                                        <div>
                                                <Button color='primary' outline size='sm' onClick={()=>fieldInputRef.current.click()}>
                                                        <FiUpload className='me-1'/> Upload photo
                                                </Button>
                                                <Input 
                                                ref={fieldInputRef}
                                                type='file'
                                                accept='image/*'
                                                hidden
                                                onChange={handlePhotoChange}
                                                />
                                                <div className='text-muted small mt-1'>JPG or PNG format, up to {MAX_PHOTO_MB} MB.</div>
                                        </div>
                                </div>

                                <Form onSubmit={handleSubmit} noValidate>
                                        <Row>
                                                {TEXT_FIELDS.map((field)=>(
                                                        <Col md="6" key={field.name}>
                                                                <FormGroup>
                                                                        <Label for={field.name}>{field.label}</Label>
                                                                        <Input 
                                                                        id={field.name}
                                                                        name={field.name}
                                                                        type={field.type}
                                                                        value={form[field.name]}
                                                                        onChange={handleChange}
                                                                        invalid={Boolean(errors[field.name])}
                                                                        />
                                                                        <FormFeedback>{errors[field.name]}</FormFeedback>
                                                                </FormGroup>
                                                        </Col>
                                                ))}

                                                <Col md="6">
                                                <FormGroup>
                                                        <Label for='cnic'>CNIC</Label>
                                                        <Input id='cnic' value={maskCnic(user.cnic)} readOnly disabled/>
                                                        <FormText>CNIC cannot be edited here.</FormText>
                                                </FormGroup>
                                                </Col>
                                        </Row>

                                        <div className='d-flex justify-content-end gap-2'>
                                                <Button color='secondary' outline type='button' onClick={handleReset}>Cancel</Button>
                                                <Button color='primary' type='submit'>Save changes</Button>
                                        </div>
                                </Form>
                        </CardBody>
                </Card>
  )
}

export default AccountTab