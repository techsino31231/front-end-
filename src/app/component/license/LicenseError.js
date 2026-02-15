"use client";

import React from "react";

/**
 * Component to display a generic error message when the license check fails.
 * This ensures users cannot access the application logic if unauthorized.
 */
export default function LicenseError({ message }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-6 text-center">
            <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-8 shadow-lg">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                    <svg
                        className="h-8 w-8 text-red-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                    </svg>
                </div>
                <h2 className="mb-2 text-2xl font-bold text-gray-900">
                    License Verification Failed
                </h2>
                <p className="mb-6 text-gray-600">
                    {message || "We encountered an issue verifying the license for this application."}
                </p>
                <div className="border-t border-gray-100 pt-6">
                    <p className="text-sm text-gray-500">
                        Please contact support or your system administrator to resolve this issue.
                    </p>
                </div>
            </div>
        </div>
    );
}
