// Original 640 x 184 pixel landscape. Integer rasterization keeps the silhouettes crisp.
(()=>{
const c=document.querySelector('canvas').getContext('2d');
let seed=919;const rnd=()=> (seed=seed*16807%2147483647)/2147483647,R=n=>Math.floor(rnd()*n);
function box(x,y,w,h,k){c.fillStyle=k;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function glow(x,y,r,a,b){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);box(x-r,y-r,r*2,r*2,g)}
const g=c.createLinearGradient(0,0,0,175);
['#030512','#0e1226','#21284b','#444966','#08091a'].forEach((k,i)=>g.addColorStop(i/4,k));box(0,0,640,184,g);
glow(446,65,165,'#818ccd','#38428200');
for(let i=0;i<470;i++)box(R(640),R(93),1,1,'#a7ccff88');
for(let i=0;i<260;i++){let x=R(650),y=R(102),w=R(60);for(let j=0;j<12;j++)box(x+R(w),y+R(5),R(w)+1,1,y<44?'#05071a26':'#17173225')}
glow(448,62,72,'#b8d9ff','#5162aa00');
for(let y=-38;y<=38;y++){let w=Math.round(Math.sqrt(38*38-y*y));box(448-w,62+y,2*w+1,1,y<10?'#e0efff':'#b5cefa');for(let i=0;i<4;i++)box(448-w+R(w*2),62+y,1,1,'#6572b044')}
for(let i=0;i<65;i++)box(359+R(150),64+R(33),R(48),1,'#46559677');
for(let i=0;i<15;i++){let x=360+R(79),y=41+R(39);box(x,y,2,1,'#100f22');box(x+2,y+1,2,1,'#100f22');box(x+4,y,1,1,'#100f22')}
function pine(x,y,h,k){box(x,y-h,1,h,k);for(let j=2;j<h;j++){let w=(.2+rnd()*.8)*j*.23;box(x-w,y-h+j,w*2,1,k)}}
function ridge(y,s,k,trees){let z=0;for(let x=0;x<640;x++){z=z*.92+R(5)-2;let a=y+s*(Math.sin(x*.043)+.5*Math.cos(x*.115)+.42*Math.sin(x*.21))+z;box(x,a,1,200,k);if(trees&&R(3)==0)pine(x,a+3,R(trees)+4,k)}}
ridge(101,12,'#353c60',0);ridge(118,8,'#292c4c',10);
function tower(x,y,w,h,k,edge){
box(x-w,y,2*w,156-y,k);box(x-w,y,2,150-y,edge);
for(let j=0;j<h;j++){let a=Math.floor(w*Math.pow(j/h,1.6)*1.22);box(x-a,y-h+j,2*a+1,1,k);if(j%5==0)box(x-a-1,y-h+j,2*a+3,1,k)}
box(x,y-h-6,1,8,k);box(x-1,y-h-4,3,1,k);
for(let z of [-w,w-1]){box(x+z,y-8,2,142-y,k);box(x+z,y-12,1,6,k)}
for(let j=y;j<140;j+=14){box(x-w-2,j,2*w+4,2,k);box(x-w,j+2,2*w,1,edge);for(let a=-w+3;a<w-1;a+=4)box(x+a,j+6,1,R(5)+2,R(4)?edge:'#ff7446')}
}
for(let i=0;i<36;i++)tower(258+R(345),95+R(34),2+R(5),6+R(23),'#1a1e38','#353852');
for(let i=0;i<19;i++)tower(455+R(101),72+R(50),3+R(7),10+R(26),'#101226','#252847');
for(let t of [[502,56,10,44],[485,69,7,31],[518,63,6,36],[470,83,6,30],[533,81,8,31],[452,96,5,23],[551,100,6,29],[493,91,9,27],[510,93,8,33]])tower(...t,'#07091a','#1d203a');
for(let x=408;x<640;x++){let y=111+Math.abs(x-500)*.43+Math.sin(x*.19)*4+R(6);box(x,y,1,100,'#07091a');if(R(5)==0)box(x,y,1,R(12),'#212746')}
for(let x=355;x<471;x++){let d=(x-355)%20-10;box(x,118,1,5+Math.floor(d*d*.09),'#111229');if(d<=-8)box(x,120,3,60,'#111229')}
for(let i=0;i<140;i++)box(248+R(320),130+R(39),R(65),R(3)+1,'#646fc113');
ridge(159,7,'#101327',15);
for(let i=0;i<100;i++){let x=R(2)?R(310):555+R(90);pine(x,170,R(80)+20+Math.max(0,x-600),'#070916')}
const ink='#03040b';
for(let x=0;x<640;x++){let y=169-19*Math.cos((x-363)*.029)+R(4)+Math.sin(x*.18)*2;box(x,y,1,80,ink);if(R(3)==0)box(x,y-R(4),1,5,ink);if(R(3)==0)box(x,y+R(6),R(6),1,'#1c1930')}
function cross(x,y,h){box(x,y-h,2,h,ink);box(x-4,y-h+5,10,2,ink)}
cross(309,160,20);cross(401,166,13);cross(571,159,18);
// A solitary traveler with a windblown red cloak
for(let j=0;j<24;j++){let a=Math.floor(j*1.4+Math.sin(j/4)*3);box(360-a,123+j,a+3,1,'#661d2a');box(360-a,123+j,R(5)+2,1,'#bf3c26');if(j>12)box(352-a,120+j,R(12),2,'#98202b')}
for(let [x,y,w,h,k] of [[354,120,14,20],[354,139,5,14],[365,137,4,16],[359,112,8,10],[360,110,6,4],[364,112,3,7,'#98624a'],[361,114,7,2],[366,117,1,3,'#ffcb7a'],[355,120,12,3,'#b73921'],[366,123,5,6],[369,127,3,8],[355,124,5,14,'#361c2a'],[365,125,5,2,'#824738'],[374,128,2,24,'#fca956'],[370,134,10,2,'#db7235']])box(x,y,w,h,k||ink);
glow(375,147,21,'#ff602255','#ff682000');
for(let i=0;i<140;i++)box(265+R(363),90+R(93),1,R(2)+1,R(3)?'#ff884077':'#ffbd64');
// Snap to larger pixel clusters, preserving the fine points of the spires.
const temp=document.createElement('canvas');
temp.width=320;temp.height=92;
temp.getContext('2d').drawImage(c.canvas,0,0,320,92);
c.imageSmoothingEnabled=false;
c.drawImage(temp,0,0,640,184);
})();
