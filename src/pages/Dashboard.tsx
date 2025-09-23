import React from 'react';
import { FiArrowUpRight, FiDollarSign, FiUsers, FiBarChart2, FiTrendingUp } from 'react-icons/fi';
import { DashboardLayout } from '../components/layout/DashboardLayout';

const stats = [
  { name: 'Total Donations', value: '1,234', change: '+12%', changeType: 'positive', icon: FiDollarSign },
  { name: 'Total Raised', value: '$45,231', change: '+8.2%', changeType: 'positive', icon: FiTrendingUp },
  { name: 'Active Campaigns', value: '24', change: '+2', changeType: 'positive', icon: FiBarChart2 },
  { name: 'Total Donors', value: '543', change: '+12.1%', changeType: 'positive', icon: FiUsers },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page header */}
        <div className="md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold leading-7 text-gray-900 dark:text-white sm:text-3xl sm:truncate">
              Dashboard
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Welcome back! Here's what's happening with your donation platform today.
            </p>
          </div>
          <div className="mt-4 flex md:mt-0 md:ml-4">
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
            >
              View Reports
            </button>
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 ml-3 text-sm font-medium text-white border border-transparent rounded-md shadow-sm bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Create Campaign
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-5 mt-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.name} className="px-4 py-5 overflow-hidden bg-white rounded-lg shadow dark:bg-gray-800 sm:p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0 p-3 rounded-md bg-primary-50 dark:bg-primary-900/30">
                  <stat.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                </div>
                <div className="flex-1 w-0 ml-5">
                  <dt className="text-sm font-medium text-gray-500 truncate dark:text-gray-400">
                    {stat.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {stat.value}
                    </div>
                    <div
                      className={`ml-2 flex items-baseline text-sm font-semibold ${
                        stat.changeType === 'positive' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {stat.change}
                      {stat.changeType === 'positive' ? (
                        <FiArrowUpRight className="self-center flex-shrink-0 w-4 h-4 ml-1 text-green-500" />
                      ) : (
                        <FiArrowUpRight className="self-center flex-shrink-0 w-4 h-4 ml-1 text-red-500 transform rotate-180" />
                      )}
                    </div>
                  </dd>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-6 mt-8 lg:grid-cols-3">
          {/* Donation Overview */}
          <div className="lg:col-span-2">
            <div className="p-6 bg-white rounded-lg shadow dark:bg-gray-800">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Donation Overview</h3>
                <div className="flex space-x-2">
                  <select
                    id="timeframe"
                    name="timeframe"
                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    defaultValue="last-30-days"
                  >
                    <option value="last-7-days">Last 7 days</option>
                    <option value="last-30-days">Last 30 days</option>
                    <option value="last-3-months">Last 3 months</option>
                    <option value="last-12-months">Last 12 months</option>
                  </select>
                </div>
              </div>
              <div className="h-80">
                {/* Chart will go here */}
                <div className="flex items-center justify-center h-full text-gray-400 bg-gray-100 rounded dark:bg-gray-700">
                  Donation chart will appear here
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <div className="p-6 bg-white rounded-lg shadow dark:bg-gray-800">
              <h3 className="mb-4 text-lg font-medium text-gray-900 dark:text-white">Recent Activity</h3>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30">
                        <FiDollarSign className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                      </div>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        New donation of $50 to "Help Children's Education"
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {item} hour{item !== 1 ? 's' : ''} ago
                      </p>
                    </div>
                  </div>
                ))}
                <div className="mt-4">
                  <a
                    href="#"
                    className="text-sm font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300"
                  >
                    View all activity
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Campaign Performance */}
        <div className="mt-8">
          <div className="p-6 bg-white rounded-lg shadow dark:bg-gray-800">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">Campaign Performance</h3>
              <a
                href="#"
                className="text-sm font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300"
              >
                View all campaigns
              </a>
            </div>
            <div className="flex flex-col">
              <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                  <div className="overflow-hidden border border-gray-200 rounded-lg dark:border-gray-700">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                          <th
                            scope="col"
                            className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase dark:text-gray-300"
                          >
                            Campaign
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-xs font-medium tracking-wider text-right text-gray-500 uppercase dark:text-gray-300"
                          >
                            Raised
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-xs font-medium tracking-wider text-right text-gray-500 uppercase dark:text-gray-300"
                          >
                            Goal
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-xs font-medium tracking-wider text-right text-gray-500 uppercase dark:text-gray-300"
                          >
                            Progress
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
                        {[
                          { name: 'Education for All', raised: 12500, goal: 20000, donors: 143 },
                          { name: 'Clean Water Initiative', raised: 8700, goal: 15000, donors: 92 },
                          { name: 'Animal Shelter Support', raised: 4300, goal: 10000, donors: 67 },
                          { name: 'Community Garden', raised: 2100, goal: 5000, donors: 34 },
                          { name: 'Tech for Kids', raised: 3500, goal: 10000, donors: 42 },
                        ].map((campaign) => (
                          <tr key={campaign.name} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">{campaign.name}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{campaign.donors} donors</div>
                            </td>
                            <td className="px-6 py-4 text-sm font-medium text-right text-gray-900 whitespace-nowrap dark:text-white">
                              ${campaign.raised.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 text-sm text-right text-gray-500 whitespace-nowrap dark:text-gray-300">
                              ${campaign.goal.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="w-full h-2 bg-gray-200 rounded-full dark:bg-gray-700">
                                <div
                                  className="h-2 bg-primary-600 rounded-full"
                                  style={{
                                    width: `${Math.min(100, (campaign.raised / campaign.goal) * 100)}%`,
                                  }}
                                />
                              </div>
                              <div className="mt-1 text-xs text-right text-gray-500 dark:text-gray-400">
                                {Math.round((campaign.raised / campaign.goal) * 100)}%
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
