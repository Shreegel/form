import React, { useState } from "react";

const emptyAddress = (type) => ({
  province: "", district: "", municipality: "", ward: "", tole: "", addressType: type
});

export default function StudentForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    citizenship: "",
    addresses: [emptyAddress("Permanent"), emptyAddress("Temporary")]
  });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const changeAddr = (i, e) => {
    const copy = [...form.addresses];
    copy[i] = { ...copy[i], [e.target.name]: e.target.value };
    setForm({ ...form, addresses: copy });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      alert("Name, Email, and Phone are required.");
      return;
    }
    onSubmit(form);
    setForm({
      name: "", email: "", phone: "", citizenship: "",
      addresses: [emptyAddress("Permanent"), emptyAddress("Temporary")]
    });
  };

  const AddressBlock = ({ idx, title }) => (
    <div className="border rounded p-3 mb-3">
      <h6 className="fw-bold mb-3">{title}</h6>
      <div className="row g-3">
        <div className="col-md-6">
          <input className="form-control" name="province" placeholder="Province"
                 value={form.addresses[idx].province} onChange={(e)=>changeAddr(idx,e)} />
        </div>
        <div className="col-md-6">
          <input className="form-control" name="district" placeholder="District"
                 value={form.addresses[idx].district} onChange={(e)=>changeAddr(idx,e)} />
        </div>
        <div className="col-md-6">
          <input className="form-control" name="municipality" placeholder="Municipality"
                 value={form.addresses[idx].municipality} onChange={(e)=>changeAddr(idx,e)} />
        </div>
        <div className="col-md-3">
          <input className="form-control" name="ward" placeholder="Ward"
                 value={form.addresses[idx].ward} onChange={(e)=>changeAddr(idx,e)} />
        </div>
        <div className="col-md-3">
          <input className="form-control" name="tole" placeholder="Tole"
                 value={form.addresses[idx].tole} onChange={(e)=>changeAddr(idx,e)} />
        </div>
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit}>
      <div className="row g-3 mb-2">
        <div className="col-md-6">
          <input className="form-control" name="name" placeholder="Name" value={form.name} onChange={change} />
        </div>
        <div className="col-md-6">
          <input className="form-control" name="email" placeholder="Email" value={form.email} onChange={change} />
        </div>
        <div className="col-md-6">
          <input className="form-control" name="phone" placeholder="Phone" value={form.phone} onChange={change} />
        </div>
        <div className="col-md-6">
          <input className="form-control" name="citizenship" placeholder="Citizenship" value={form.citizenship} onChange={change} />
        </div>
      </div>

      <AddressBlock idx={0} title="Permanent Address" />
      <AddressBlock idx={1} title="Temporary Address" />

      <div className="text-end">
        <button className="btn btn-primary">Submit</button>
      </div>
    </form>
  );
}
