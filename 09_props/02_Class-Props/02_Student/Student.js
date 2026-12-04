class Student extends React.Component {
    render() {
      let {City,Pincode} = this.props.address;
   ;
      return (
       <div> <h1>
          student details
        </h1>
        <p>Name:{this.props.name}</p>
        <p>age:{this.props.age}</p>
        <p>Subject:{this.props.subjects.join(",")}</p>
        <p>Marks:{this.props.marks.join(",")}</p>
        <p>Pass:{String(this.props.ispass)}</p>
        <p>City:{City}</p>
        <p>Pincode:{Pincode}</p>
        </div>
      );
    }
  }
  