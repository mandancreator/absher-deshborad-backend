
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    // Basic Details
    name: {
      type: String,
      required: true,
      trim: true,
    },

    idNo: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      default: '',
      trim: true,
    },

    password: {
      type: String,
      default: '',
    },

    // Personal Details (Absher)
    birthCity: { type: String, default: '', trim: true },
    birthCountry: { type: String, default: '', trim: true },
    dateOfBirth: { type: String, default: '', trim: true },
    maritalStatus: { type: String, default: '', trim: true },
    serviceTransfers: { type: String, default: '', trim: true },
    religion: { type: String, default: '', trim: true },
    workPermit: { type: String, default: '', trim: true },
    fingerprintRegistered: { type: String, default: '', trim: true },

    // Sponsor Details
    employerName: { type: String, default: '', trim: true },
    employerIdNumber: { type: String, default: '', trim: true },

    // Health Insurance
    insuranceIssueDate: { type: String, default: '', trim: true },
    insuranceExpiryDate: { type: String, default: '', trim: true },
    bloodType: { type: String, default: '', trim: true },

    // Passport Information
    passportNo: { type: String, default: '', trim: true },
    passportType: { type: String, default: '', trim: true },
    passportIssueDate: { type: String, default: '', trim: true },
    passportExpiryDate: { type: String, default: '', trim: true },
    passportPlaceOfIssue: { type: String, default: '', trim: true },
    passportStatus: { type: String, default: '', trim: true },

    // Resident ID (Iqama)
    idVersion: { type: String, default: '', trim: true },
    iqamaIssueDate: { type: String, default: '', trim: true },
    iqamaExpiryDate: { type: String, default: '', trim: true },

    // Travel Record & Status
    travelStatus: { type: String, default: '', trim: true },
    lastTravelDestination: { type: String, default: '', trim: true },
    lastTravelDate: { type: String, default: '', trim: true },
    balance: { type: String, default: '', trim: true },

    // My Visa / Work Visa Details
    amountDeposit: {
      type: String,
      default: 'SAR 0.00',
      trim: true,
    },

    visaType: {
      type: String,
      default: 'Work Visa',
      trim: true,
    },

    visaNumber: {
      type: String,
      default: '',
      trim: true,
    },

    visaIssueDate: {
      type: String,
      default: '',
      trim: true,
    },

    visaExpiryDate: {
      type: String,
      default: '',
      trim: true,
    },

    visaStatus: {
      type: String,
      default: 'Valid',
      trim: true,
    },

    // All Records (large text input)
    allRecords: {
      type: String,
      default: '',
      trim: true,
    },

    // Profile Image
    userImageUrl: { type: String, default: '' },
    userImagePublicId: { type: String, default: '' },

    // Card Image
    cardImageUrl: { type: String, default: '' },
    cardImagePublicId: { type: String, default: '' },

    // Iqama Image
    iqamaImageUrl: { type: String, default: '' },
    iqamaImagePublicId: { type: String, default: '' },

    // QR Code 1
    qrCode1Url: { type: String, default: '' },
    qrCode1PublicId: { type: String, default: '' },

    // Driving License Image
    drivingLicenseImageUrl: { type: String, default: '' },
    drivingLicenseImagePublicId: { type: String, default: '' },

    // QR Code 2
    qrCode2Url: { type: String, default: '' },
    qrCode2PublicId: { type: String, default: '' },
  },
  {
    timestamps: true,
    strict: true,
  }
);

module.exports =
  mongoose.models.Item ||
  mongoose.model('Item', itemSchema);
