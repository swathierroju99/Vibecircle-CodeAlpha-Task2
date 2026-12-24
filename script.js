
let posts=[
{name:"Priya Sharma",user:"@priya",text:"Beautiful sunset in Hyderabad! 🌅",img:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",likes:248,comments:["Wow! 😍"]},
{name:"Rahul Verma",user:"@rahul_codes",text:"Completed CodeAlpha Task 1! 💻🎉",img:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",likes:512,comments:["Congrats!"]},
{name:"Ananya Reddy",user:"@ananya",text:"Coffee + Code = Perfect Day ☕",img:"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",likes:189,comments:["Same here!"]}
];
function render(){
document.getElementById('feed').innerHTML=posts.map((p,i)=>`
<div class="card">
<div style="display:flex;gap:12px;align-items:center"><div class="avatar small">${p.name[0]}</div><div><b>${p.name}</b><br><small>${p.user}</small></div></div>
<p style="margin-top:15px">${p.text}</p>
${p.img?`<img class="post-img" src="${p.img}">`:''}
<p>❤️ <b>${p.likes}</b> likes</p><br>
<div class="actions"><button onclick="like(this,${i})">❤️ Like</button><button onclick="alert('Post Shared!')">↗ Share</button></div>
${p.comments.map(c=>`<div class="comment">${c}</div>`).join('')}
<div style="display:flex;gap:8px;margin-top:10px"><input id="c${i}" placeholder="Write comment..." style="flex:1;padding:10px;border-radius:20px;border:1px solid #ddd"><button class="btn" onclick="comment(${i})">Send</button></div>
</div>`).join('');
document.getElementById('postsCount').innerText=posts.length;
}
function like(b,i){b.classList.toggle('liked');posts[i].likes+=b.classList.contains('liked')?1:-1;render()}
function comment(i){let v=document.getElementById('c'+i).value;if(v){posts[i].comments.push("Swathi: "+v);render()}}
function addPost(){let v=document.getElementById('newPost').value;if(!v)return alert('Write something!');posts.unshift({name:"Swathi Erroju",user:"@swathi_dev",text:v,img:"",likes:0,comments:[]});render();alert('Post Published! 🎉')}
let friends=[["A","Arjun Kumar"],["K","Kavya Nair"],["V","Vikram Singh"]];
document.getElementById('suggestions').innerHTML=friends.map(f=>`<div style="display:flex;justify-content:space-between;align-items:center;margin:15px 0"><b>${f[1]}</b><button class="btn" onclick="this.innerText='Following ✓'">Follow</button></div>`).join('');
render();