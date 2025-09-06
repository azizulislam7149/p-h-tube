const allBtnContainer = async () => {
    try {
        const res = await fetch('https://openapi.programming-hero.com/api/phero-tube/categories');
        const data = await res.json();
        displayData(data.categories); // check the response
        return data;
    } catch (error) {
        console.error("Error fetching categories:", error);
    }
};
allBtnContainer();
const displayData = (categories)=>{
    const btnContainer = document.getElementById('all-btn-container')
    for(const category of categories ){
        const div = document.createElement('div');
        div.classList.add('btn');
        div.innerHTML = `
        <button id= "btn-${category.category_id}" onclick="categoryByBtn(${category.category_id})" class="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl">${category.category}</button>
     
        
        `
        btnContainer.appendChild(div)
    }
}
const categoryByBtn = (id) => {
    alert(id);

    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
        .then((res) => res.json())
        .then((data) => {
            removeActiveBtn();
            // সব button থেকে active remove করুন
            const allBtns = document.querySelectorAll('.category-btn');
            allBtns.forEach(btn => btn.classList.remove('active'));

            // click করা button কে active দিন
            const activeBtn = document.getElementById(`btn-${id}`);
            if (activeBtn) {
                activeBtn.classList.add('active');
            }

            // API data display function call
            allDataDisplay(data.category);
        })
        .catch((error) => console.error("Error fetching category:", error));
};


 const loadVideos = async () => {
    try {
      const res = await fetch("https://openapi.programming-hero.com/api/phero-tube/videos"); 
      const data = await res.json();
      allDataDisplay(data.videos); 
    } catch (error) {
      console.error("Error fetching videos:", error);
    }
  };

  loadVideos();

// helper function - convert seconds timestamp to "time ago"
const formatPostedDate = (seconds) => {
  if (!seconds) return "No date available";

  const now = new Date();
  const posted = new Date(seconds * 1000); // timestamp আসছে সেকেন্ডে, তাই *1000
  const diff = Math.floor((now - posted) / 1000); // difference in seconds

  if (diff < 60) return `${diff} sec ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)} days ago`;
  if (diff < 31536000) return `${Math.floor(diff / 2592000)} months ago`;

  return `${Math.floor(diff / 31536000)} years ago`;
};

const allDataDisplay = (videos) => {
  const container = document.getElementById("video-container");
  container.innerHTML = ""; // clear before appending

if(videos.length=== 0){
    container.classList.remove('grid')
    container.innerHTML=`
    <div class= "min-h[300px] mt-6 flex justify-center flex-col items-center">
    <img src="/design/Frame 3.png" alt="">
    <p>No  videos here</p>
    </div>
    `
}
else{
    container.classList.add('grid');
}


  videos.forEach(video => {
    const author = video.authors[0]; 
    const verifiedIcon = author.verified ? "✅" : ""; // ✅ boolean check

    const div = document.createElement("div");
    div.classList.add("video-card");

    div.innerHTML = `
     <div>
      <img src="${video.thumbnail}" alt="${video.title}">
      <h3>${formatPostedDate(video.others.posted_date)}</h3>
     </div>

      <div class="title">${video.title}</div>
      <div class="author">
        <img src="${author.profile_picture}" alt="${author.profile_name}">
        <span>${author.profile_name} ${verifiedIcon}</span>
   

      </div>
             <p> <button onclick= "loadDetails('${video.video_id}')" class="btn">Details</button></P>
      <div class="views">Views: ${video.others.views}</div>
      <div class="desc">${video.description ? video.description : "No description available"}</div>
    `;
    container.appendChild(div);
  });
};
const removeActiveBtn = ()=>{
const buttons = document.getElementsByClassName('btn')
console.log(buttons)
for(let btn of buttons){
    btn.classList.remove('active');
}

}

const loadDetails = (videoId) => {
    console.log(videoId);

    fetch(`https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`)
        .then((res) => res.json())
        .then((data) => {
            displayDitails(data.video);
            // এখানে আপনি চাইলে modal/display function call করতে পারেন
            // example: showVideoDetails(data.video);
        })
        .catch((error) => console.error("Error fetching video details:", error));
};

const displayDitails =(videoDetails)=>{
console.log(videoDetails);
const modalContent = document.getElementById('modal-box-content')
modalContent.innerHTML= `
<img src="${videoDetails.thumbnail}" alt="">
<p>${videoDetails.description}</p>
`

document.getElementById('my_modal_1').showModal()

}