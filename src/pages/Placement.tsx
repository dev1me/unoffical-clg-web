import React, { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, query, orderBy, updateDoc, doc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Company, PlacementOpportunity } from '../types';
import { Briefcase, Plus, Building, Users, Calendar, DollarSign, CheckCircle, Star } from 'lucide-react';

const Placement: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [opportunities, setOpportunities] = useState<PlacementOpportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateCompany, setShowCreateCompany] = useState(false);
  const [showCreateOpportunity, setShowCreateOpportunity] = useState(false);
  const { userProfile } = useAuth();

  const [companyForm, setCompanyForm] = useState({
    name: '',
    description: '',
    website: '',
    logo: ''
  });

  const [opportunityForm, setOpportunityForm] = useState({
    companyId: '',
    role: '',
    package: '',
    eligibility: '',
    description: '',
    requirements: '',
    applicationDeadline: ''
  });

  const isAdmin = userProfile?.roles.includes('admin');

  useEffect(() => {
    fetchCompanies();
    fetchOpportunities();
  }, []);

  const fetchCompanies = async () => {
    try {
      const q = query(collection(db, 'companies'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const companiesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Company[];
      setCompanies(companiesData);
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  const fetchOpportunities = async () => {
    try {
      const q = query(collection(db, 'placements'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const opportunitiesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as PlacementOpportunity[];
      setOpportunities(opportunitiesData);
    } catch (error) {
      console.error('Error fetching opportunities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;

    try {
      const companyData = {
        ...companyForm,
        createdAt: Date.now()
      };

      await addDoc(collection(db, 'companies'), companyData);
      setCompanyForm({ name: '', description: '', website: '', logo: '' });
      setShowCreateCompany(false);
      fetchCompanies();
    } catch (error) {
      console.error('Error creating company:', error);
    }
  };

  const handleCreateOpportunity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;

    try {
      const selectedCompany = companies.find(c => c.id === opportunityForm.companyId);
      if (!selectedCompany) return;

      const opportunityData = {
        companyId: opportunityForm.companyId,
        companyName: selectedCompany.name,
        role: opportunityForm.role,
        package: opportunityForm.package,
        eligibility: opportunityForm.eligibility,
        description: opportunityForm.description,
        requirements: opportunityForm.requirements.split(',').map(req => req.trim()).filter(req => req),
        applicationDeadline: new Date(opportunityForm.applicationDeadline).getTime(),
        interestedStudents: [],
        createdAt: Date.now()
      };

      await addDoc(collection(db, 'placements'), opportunityData);
      setOpportunityForm({ companyId: '', role: '', package: '', eligibility: '', description: '', requirements: '', applicationDeadline: '' });
      setShowCreateOpportunity(false);
      fetchOpportunities();
    } catch (error) {
      console.error('Error creating opportunity:', error);
    }
  };

  const handleMarkInterest = async (opportunityId: string) => {
    if (!userProfile) return;

    try {
      const opportunity = opportunities.find(o => o.id === opportunityId);
      if (!opportunity) return;

      const isInterested = opportunity.interestedStudents.includes(userProfile.uid);
      
      await updateDoc(doc(db, 'placements', opportunityId), {
        interestedStudents: isInterested 
          ? arrayRemove(userProfile.uid)
          : arrayUnion(userProfile.uid)
      });

      fetchOpportunities();
    } catch (error) {
      console.error('Error updating interest:', error);
    }
  };

  const isDeadlinePassed = (deadline: number) => {
    return Date.now() > deadline;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Placement Corner</h1>
          <p className="text-gray-600">Explore career opportunities and connect with recruiters</p>
        </div>
        {isAdmin && (
          <div className="mt-4 sm:mt-0 flex space-x-2">
            <button
              onClick={() => setShowCreateCompany(true)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors inline-flex items-center"
            >
              <Building className="h-4 w-4 mr-2" />
              Add Company
            </button>
            <button
              onClick={() => setShowCreateOpportunity(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors inline-flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Opportunity
            </button>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <Building className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{companies.length}</p>
              <p className="text-sm text-gray-600">Companies</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <Briefcase className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{opportunities.length}</p>
              <p className="text-sm text-gray-600">Open Positions</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">
                {opportunities.reduce((sum, opp) => sum + opp.interestedStudents.length, 0)}
              </p>
              <p className="text-sm text-gray-600">Applications</p>
            </div>
          </div>
        </div>
      </div>

      {/* Create Company Form */}
      {showCreateCompany && isAdmin && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Company</h3>
          <form onSubmit={handleCreateCompany} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                <input
                  type="text"
                  value={companyForm.name}
                  onChange={(e) => setCompanyForm({ ...companyForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                <input
                  type="url"
                  value={companyForm.website}
                  onChange={(e) => setCompanyForm({ ...companyForm, website: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={companyForm.description}
                onChange={(e) => setCompanyForm({ ...companyForm, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Logo URL (Optional)</label>
              <input
                type="url"
                value={companyForm.logo}
                onChange={(e) => setCompanyForm({ ...companyForm, logo: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Add Company
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCreateCompany(false);
                  setCompanyForm({ name: '', description: '', website: '', logo: '' });
                }}
                className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Create Opportunity Form */}
      {showCreateOpportunity && isAdmin && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Opportunity</h3>
          <form onSubmit={handleCreateOpportunity} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                <select
                  value={opportunityForm.companyId}
                  onChange={(e) => setOpportunityForm({ ...opportunityForm, companyId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select Company</option>
                  {companies.map(company => (
                    <option key={company.id} value={company.id}>{company.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <input
                  type="text"
                  value={opportunityForm.role}
                  onChange={(e) => setOpportunityForm({ ...opportunityForm, role: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Package</label>
                <input
                  type="text"
                  value={opportunityForm.package}
                  onChange={(e) => setOpportunityForm({ ...opportunityForm, package: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., 8-12 LPA"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Application Deadline</label>
                <input
                  type="datetime-local"
                  value={opportunityForm.applicationDeadline}
                  onChange={(e) => setOpportunityForm({ ...opportunityForm, applicationDeadline: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Eligibility</label>
              <input
                type="text"
                value={opportunityForm.eligibility}
                onChange={(e) => setOpportunityForm({ ...opportunityForm, eligibility: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., B.Tech CSE, 7+ CGPA"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={opportunityForm.description}
                onChange={(e) => setOpportunityForm({ ...opportunityForm, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Requirements (comma separated)</label>
              <input
                type="text"
                value={opportunityForm.requirements}
                onChange={(e) => setOpportunityForm({ ...opportunityForm, requirements: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Java, Spring Boot, React"
              />
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Add Opportunity
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCreateOpportunity(false);
                  setOpportunityForm({ companyId: '', role: '', package: '', eligibility: '', description: '', requirements: '', applicationDeadline: '' });
                }}
                className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Opportunities List */}
      {opportunities.length > 0 ? (
        <div className="space-y-4">
          {opportunities.map((opportunity) => {
            const isInterested = userProfile && opportunity.interestedStudents.includes(userProfile.uid);
            const deadlinePassed = isDeadlinePassed(opportunity.applicationDeadline);
            
            return (
              <div key={opportunity.id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {opportunity.role}
                        </h3>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {opportunity.companyName}
                        </span>
                        {deadlinePassed && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            Expired
                          </span>
                        )}
                      </div>
                      
                      <p className="text-gray-600 mb-4">
                        {opportunity.description}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium text-gray-900">{opportunity.package}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-blue-600" />
                          <span className="text-sm text-gray-600">{opportunity.eligibility}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-orange-600" />
                          <span className="text-sm text-gray-600">
                            Deadline: {new Date(opportunity.applicationDeadline).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-purple-600" />
                          <span className="text-sm text-gray-600">
                            {opportunity.interestedStudents.length} interested
                          </span>
                        </div>
                      </div>

                      {opportunity.requirements.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Requirements:</h4>
                          <div className="flex flex-wrap gap-2">
                            {opportunity.requirements.map(req => (
                              <span key={req} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                {req}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-4 lg:mt-0 lg:ml-6 flex-shrink-0">
                      {userProfile && !deadlinePassed && (
                        <button
                          onClick={() => handleMarkInterest(opportunity.id)}
                          className={`px-6 py-2 rounded-md text-sm font-medium transition-colors flex items-center ${
                            isInterested
                              ? 'bg-green-600 text-white hover:bg-green-700'
                              : 'bg-blue-600 text-white hover:bg-blue-700'
                          }`}
                        >
                          <Star className={`h-4 w-4 mr-2 ${isInterested ? 'fill-current' : ''}`} />
                          {isInterested ? 'Interested' : 'Mark Interest'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No opportunities available</h3>
          <p className="text-gray-500 mb-6">No placement opportunities have been posted yet.</p>
          {isAdmin && (
            <button
              onClick={() => setShowCreateOpportunity(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors inline-flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add First Opportunity
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Placement;