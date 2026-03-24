function User({ name }) {
  return <h2>안녕하세요 {name}님</h2>;
}

function Product({ name, price }) {
  return (
    <div>
      <br></br>
      <h2>실습3</h2>
      <h3>상품: {name}</h3>
      <p>가격: {price}</p>
    </div>
  );
}

function ProfileCard({ name, age, job}) {
  return (
    <div>
      <br></br>
      <h3>이름: {name}</h3>
      <h3>나이: {age}</h3>
      <h3>직업: {job}</h3>
    </div>
  );
}

function Button({ text }) {
  <br></br>
  return <button>{text}</button>;
}

function FruitList({fruits}){
  return(
    <ul>
      {fruits.map((fruit, index) => {
        <li key={index}>{fruit}</li>
      })}
    </ul>
  )
  
}



function App() {
  return (
    <>
      <br></br>
      <User name="민지" />
      <User name="철수" />
      <Product name="노트북" price="100만원" />
      <Product name="키보드" price="5만원" />
      <ProfileCard name="김민지" age="20" job="학생"/>
      <Button text="로그인" />
      <Button text="회원가입" />
      <Button text="삭제" />
    

    </>
  );
}

export default App;

