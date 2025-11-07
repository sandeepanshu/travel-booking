import React, { useState } from 'react';
import { Input, Button, DatePicker, List } from 'antd';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function FlightSearch(){
  const [from, setFrom] = useState('DEL');
  const [to, setTo] = useState('BOM');
  const [date, setDate] = useState('');
  const navigate = useNavigate();

  const fetchFlights = async () => {
    const res = await api.get('/search/flights', { params: { from, to, date } });
    return res.data;
  }

  const { data, refetch, isFetching } = useQuery(['flights', from, to, date], fetchFlights, { enabled: false });

  return (
    <div style={{ padding: 20 }}>
      <h2>Search Flights</h2>
      <Input value={from} onChange={e=>setFrom(e.target.value.toUpperCase())} style={{ width:120, marginRight: 8}} />
      <Input value={to} onChange={e=>setTo(e.target.value.toUpperCase())} style={{ width:120, marginRight: 8}} />
      <DatePicker onChange={(d, s)=> setDate(s)} style={{ marginRight: 8 }} />
      <Button onClick={() => refetch()}>Search</Button>

      <div style={{ marginTop: 16 }}>
        {isFetching ? 'Loading...' : (
          <List dataSource={data?.offers || []} renderItem={(o:any) => (
            <List.Item>
              <div style={{ flex: 1 }}>{o.airline} {o.flightNumber} — {o.price?.total}</div>
              <Button onClick={() => navigate(`/booking/${o.id}`, { state: { offer: o }})}>Book</Button>
            </List.Item>
          )} />
        )}
      </div>
    </div>
  )
}
