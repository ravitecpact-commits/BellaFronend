import React, { useMemo, useReducer, useState } from 'react'
import { Table, Input, Dropdown } from 'antd'
import useGetUsersAnalyticsQuery from '../components/hooks/analytics/useGetUsersAnalyticsQuery'
import { useDebounce } from 'use-debounce'
import { DotsThreeOutlineVertical } from '@phosphor-icons/react'

const defaultState = {
  query: '',
  per_page_users: 10,
  current_page: 1,
  sort_method: '',
  sort_column: '',
}

const filterReducer = (state, action) => {
  if (Array.isArray(action)) {
    const updatedState = { ...state }
    action.forEach((item) => {
      updatedState[item.type] = item.payload
    })
    return updatedState
  }
  return {
    ...state,
    [action.type]: action.payload,
  }
}

const UsersAnalytics = () => {
  const [state, dispatch] = useReducer(filterReducer, defaultState)
  const [debouncedSearchQuery] = useDebounce(state.query, 500)
  const { query, per_page_users, current_page, sort_column, sort_method } = state

  const { data, isLoading } = useGetUsersAnalyticsQuery({
    ...state,
    query: debouncedSearchQuery,
  })
  const users = data?.data?.users || []
  const meta = data?.data?.meta || {}

  console.log({ state })

  const handleTableChange = (current_page, pageSize) => {
    dispatch([
      { type: 'per_page_users', payload: pageSize },
      { type: 'current_page', payload: current_page },
    ])
  }

  const getSorter =
    (column) =>
    (...args) => {
      dispatch([
        { type: 'sort_column', payload: column },
        { type: 'sort_method', payload: args[2] === 'ascend' ? 'asc' : 'desc' },
      ])
    }

  const columns = useMemo(
    () => [
      {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
      },
      {
        title: 'Email',
        dataIndex: 'email',
        key: 'email',
      },
      {
        title: 'Gender',
        dataIndex: 'gender',
        key: 'gender',
        align: 'center',
      },
      {
        title: 'Date of Birth',
        dataIndex: 'dob',
        key: 'dob',
        align: 'center',
      },
      {
        title: 'Is Premium',
        dataIndex: 'isPremium',
        key: 'isPremium',
        render: (isPremium) => (isPremium ? 'Yes' : 'No'),
        align: 'center',
      },
      {
        title: 'Total Messages',
        dataIndex: 'totalMessages',
        key: 'totalMessages',
        align: 'center',
        sorter: getSorter('totalMessages'),
      },
      {
        title: 'Streak',
        dataIndex: 'streak',
        key: 'streak',
        align: 'center',
        sorter: getSorter('streak'),
      },
      // {
      //   title: 'Preferences',
      //   children: [
      {
        title: 'Pledge',
        dataIndex: ['preferences', 'pledge'],
        key: 'preferences.pledge',
        render: (pledge) => (pledge !== null ? pledge : 'N/A'),
        sorter: getSorter('preferences.pledge'),
      },
      {
        title: 'Voice',
        dataIndex: ['preferences', 'voice'],
        key: 'preferences.voice',
      },
      {
        title: 'Want Premium',
        dataIndex: ['preferences', 'wantPremium'],
        key: 'preferences.wantPremium',
        render: (wantPremium) => (wantPremium ? 'Yes' : 'No'),
        align: 'center',
      },
      //   ],
      // },
      {
        title: 'Created At',
        dataIndex: 'createdAt',
        key: 'createdAt',
        render: (text) => new Date(text).toLocaleString(),
        align: 'center',
        sorter: getSorter('createdAt'),
        width: 165
      },
      {
        // width: "4rem"
        render: () => (
          <Dropdown
            menu={{
              items: [
                {
                  label: 'Check Analytics',
                  onClick: () => {},
                },
              ],
            }}
          >
            <DotsThreeOutlineVertical className="p-0 m-0 size-6" weight="duotone" />
          </Dropdown>
        ),
      },
    ],
    [state.current_page, state.per_page_users, state.sort_column, state.sort_method],
  )
  return (
    <div className="p-6">
      <Input.Search
        placeholder="Search users"
        onChange={(e) => dispatch({ type: 'query', payload: e.target.value })}
        style={{ marginBottom: 16, width: 300 }}
        className=""
      />
      <Table
        size='small'
        rowKey={(record) => record.sessionId}
        dataSource={users || []}
        columns={columns}
        pagination={{
          current: meta?.current_page || 1,
          pageSize: meta?.per_page_users || 2,
          total: meta?.totalPages * (meta?.per_page_users || 2),
          showSizeChanger: true,
          onChange: handleTableChange,
        }}
        loading={isLoading}
        // onChange={handleTableChange}
      />
    </div>
  )
}

export default UsersAnalytics
