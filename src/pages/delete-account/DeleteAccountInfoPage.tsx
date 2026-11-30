import React from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../context/useAuth";
import LegalDocumentView from "../../legal/LegalDocumentView";
import { DELETE_ACCOUNT } from "../../legal/deleteAccountContent";
import "./delete-account-info.scss";

/**
 * Public page explaining how to delete an account (/delete-account). It is
 * linked from the store listings, so it works without signing in.
 */
const DeleteAccountInfoPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="delete-account-info">
      <div className="delete-account-info__bar">
        <span className="delete-account-info__brand">PMU Forms</span>
        <button
          type="button"
          className="delete-account-info__action"
          onClick={() =>
            isAuthenticated
              ? navigate("/profile")
              : navigate("/", { state: { authPage: "login" } })
          }
        >
          {isAuthenticated ? "Go to Settings" : "Sign in to delete"}
        </button>
      </div>
      <LegalDocumentView doc={DELETE_ACCOUNT} />
    </div>
  );
};

export default DeleteAccountInfoPage;
