import { Card, CardBody } from "reactstrap";
import "../styles/login.css";
import { BRAND } from './../config/brand';
import PropTypes from "prop-types";

const AuthLayout = ({children}) => {
  return (
        <div className="auth-page">
                <div className="auth-brand">
                        <img src="/logo.svg" alt={BRAND.name} width={40} height={40}/>
                        <span>{BRAND.name}</span>
                </div>

                <Card className="auth-card shadow">
                        <CardBody className="p-4">{children}</CardBody>
                </Card>
        </div>
  )
}

AuthLayout.propTypes ={
        children:PropTypes.node.isRequired
}

export default AuthLayout