// 1) function block(){
//     for(let i = 1 ;i <10000000000;i++){}
// }

// console.log("one")
// block()
// console.log("two")
// იპოვე გამოსავალი როგორ შეიძლება გაეშვას ჯერ  console.log("one") console.log("two") შემდეგ ფუნქცია
// აუცილებელია გამოიყენო ფრომისი

// const myPromise = new Promise((res, rej) => {
//     res("test");
// })

// function block(){
//      for(let i = 1 ;i <10000000000;i++){}
//  }

// console.log("one")
// myPromise.then(res => {
//     block();
// })
// console.log("two")

// 2)ორი პრომისი შექმენი (ერთმა დაარესოლვოს, ერთმა დაარეჯექთოს) და ორივე შემთხვევა დაამუშავე then/catch-ით  ცალცალკეც და “ჯგუფურადაც”  - ჯგუფურად Allsetteld გამოიყენე.

// const promise1 = new Promise((res, rej) => {
//   res("test");
// });

// promise1.then(res => {
//     console.log("success", res);

// }).catch(err => {
//     console.log("Error", err);

// })

// const promise2 = new Promise((res, rej) => {
//   rej("test2");
// });

// promise2.then(res => {
//     console.log("success", res);

// }).catch(err => {
//     console.log("Error", err);

// })

// Promise.allSettled([promise1, promise2]).then(res => {
//     console.log(res);

// })

// 3)შექენი 4 პრომისი (ზოგი resolve, ზოგი reject). დააბრუნე მარტო პირველი დარესოლვებული

// const p1 = new Promise((res, rej) => rej("p1 rejected"));
// const p2 = new Promise((res, rej) =>
//   setTimeout(() => rej("p2 rejected"), 500)
// );
// const p3 = new Promise((res, rej) =>
//   setTimeout(() => res("p3 resolved"), 300)
// );
// const p4 = new Promise((res, rej) =>
//   setTimeout(() => res("p4 resolved"), 1000)
// );

// Promise.any([p1,p2,p3,p4]).then(res => {
//     console.log(res);

// })

// 4)შექმენი 4 ფრომისი  და რედიუსით დაითვალე რამდენია წარმატებული და რამდენი წარუმატებელი

// const p1 = new Promise((res, rej) => rej("p1 rejected"));
// const p2 = new Promise((res, rej) =>
//   setTimeout(() => rej("p2 rejected"), 500)
// );
// const p3 = new Promise((res, rej) =>
//   setTimeout(() => res("p3 resolved"), 300)
// );
// const p4 = new Promise((res, rej) =>
//   setTimeout(() => res("p4 resolved"), 1000)
// );

// Promise.allSettled([p1, p2, p3, p4]).then((res) => {
//   const amount = res.reduce(
//     (acc, cur) => {
//       if (cur.status === "fulfilled") acc.success++;
//       else if (cur.status === "rejected") acc.fail++;
//       return acc;
//     },
//     { success: 0, fail: 0 }
//   );

//   console.log(amount);
// });

// 5) შექმენი 5 ფრომისი და გაფილტრე ეს ფრომისები დააბრუნე ამრტო წარუმატებლები

// const p1 = new Promise((res, rej) => rej("p1 rejected"));
// const p2 = new Promise((res, rej) =>
//   setTimeout(() => rej("p2 rejected"), 500)
// );
// const p3 = new Promise((res, rej) =>
//   setTimeout(() => res("p3 resolved"), 300)
// );
// const p4 = new Promise((res, rej) =>
//   setTimeout(() => res("p4 resolved"), 1000)
// );
// const p5 = new Promise((res, rej) => {
//     setTimeout(() => rej("p5 rejected"), 1500)
// });

// Promise.allSettled([p1,p2,p3,p4,p5]).then(res => {
//     const filtered = res.filter(elem => elem.status === "fulfilled");
//     console.log(filtered);
    
// })


// 6)api1 = https://jsonplaceholder.typicode.com/users
// api2 = https://jsonplaceholder.typicode.com/posts
// გაუშვი ეს ორი API ერთდროულად

// const url1 = "https://jsonplaceholder.typicode.com/users";
// const url2 = "https://jsonplaceholder.typicode.com/posts";

// async function fetchUsers(url) {
//     const res = await fetch(url1);
//     const data = await res.json();
//     return data;
// }

// async function fetchPosts(url) {
//     const res = await fetch(url2);
//     const data = await res.json();
//     return data;
// }

// Promise.all([fetchUsers(), fetchPosts()]).then((data) => {
//     console.log(data);
    
    
    
    
// }).catch(err => {
//     console.log(err);
    
// })


