const paths=['M3 5h18v14H3zM9 5v14m6-14v14','M5 6a9 9 0 1 1-1 10M5 2v5h5','M3 6h18M3 12h13M3 18h8','M10 2h4v5h-4zM12 7v5M5 17v-5h14v5M2 17h6v5H2zM16 17h6v5h-6z','M12 7L6 17h12zM9 4a3 3 0 1 0 6 0a3 3 0 1 0-6 0M2 19a3 3 0 1 0 6 0a3 3 0 1 0-6 0M16 19a3 3 0 1 0 6 0a3 3 0 1 0-6 0','M10 3L6 21M18 3l-4 18M3 9h18M2 15h18','M2 5h20M2 19h20M3 9h4v6H3zM10 9h4v6h-4zM17 9h4v6h-4z','M12 2a10 10 0 1 0 .01 0M12 6v6l4 2','M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z','M12 3L2 21h20zM12 10v4m0 3v.2','M12 6Q7 3 2 5v15q5-2 10 1q5-3 10-1V5q-5-2-10 1v15','M5 3l15 9-15 9z','M5 5v14M19 5L8 12l11 7z','M19 5v14M5 5l11 7-11 7z','M4 10a8 8 0 1 1 1 7M4 4v6h6','M5 12h14M12 5v14','M4 12l5 5L20 6','M8 6l-6 6 6 6M16 6l6 6-6 6','M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5','M8 5v14M16 5v14']
const icon=i=>i==null?'':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>',btn=(s,f,i,c='',d=false)=>'<button class="'+c+'" onclick="'+f+'" '+(d?'disabled':'')+'>'+icon(i)+s+'</button>',esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
logo.innerHTML=icon(18)+'DSA Studio'
const topics=['Arrays','Recursion','Sorting','Trees','Graphs','Hashing','Queues','Time & Space'],titles=['Reverse an array','Factorial','Bubble sort','Inorder traversal','Breadth-first search','Linear probing','FIFO queue','Nested loop analysis','Find the maximum'],samples=['2, 7, 4, 9, 1, 5','5','5, 3, 8, 2, 1','4, 2, 6, 1, 3, 5, 7','0-1, 0-2, 1-3, 2-4','10, 17, 3, 22','4, 8, 2, -, 6, -','4','4, 8, 2, 9'],desc=['Reverse the elements of an array in place using two pointers.','Calculate n! by reducing n to zero.','Sort the array in ascending order by swapping adjacent elements.','Visit a complete binary tree given in level order.','Visit the reachable vertices of an undirected graph starting at 0.','Insert nonnegative keys into seven slots using key % 7.','Enter numbers to enqueue and a dash to dequeue.','Count operations when both loops run n times.','Scan the array to find its largest element.'],steps=[
'Set left to 0 and right to n − 1.|Swap the two values while left < right.|Move both pointers inward. Stop when they meet or cross.',
'Return 1 for 0!.|Call factorial(n − 1) for positive n.|Multiply each returned value by n.',
'Compare adjacent pairs from left to right.|Swap when the first value is larger.|Exclude the largest remaining value after each pass.',
'Start at index 0. Stop outside the array.|Visit the left child at 2i + 1.|Record the node, then visit the right child at 2i + 2.',
'Mark 0 seen and enqueue it.|Remove the front vertex and record it.|Enqueue unseen neighbours in ascending order. Repeat until empty.',
'Start at key % 7.|Move one slot at a time, wrapping at 7.|Store the key in the first empty slot.',
'Start with an empty queue.|Append numbers at the rear.|Remove from the front for each dash, checking for underflow.',
'Run the outer loop n times.|Run the inner loop n times per outer iteration.|Multiply the bounds. Only a fixed number of counters is needed.',
'Start with the first value.|Compare each remaining element with the maximum.|Keep the larger value.'],cost=['n/1','n/n','n²/1','n/log n','V²/V','n²/n','n/n','n²/1','n/1']
const codes=[`void reverseArray(int a[], int n) {
    for (int l=0, r=n-1; l<r; ++l, --r) {
        int t=a[l];
        a[l]=a[r];
        a[r]=t;
    }
}`,`long long factorial(int n) {
    if (n==0) return 1;
    return n * factorial(n-1);
}`,`void bubble(int a[], int n) {
    for (int end=n-1; end>0; --end)
        for (int i=0; i<end; ++i)
            if (a[i]>a[i+1]) {
                int t=a[i];
                a[i]=a[i+1];
                a[i+1]=t;
            }
}`,`#include <stdio.h>
void inorder(int a[], int n, int i) {
    if (i>=n) return;
    inorder(a,n,2*i+1);
    printf("%d ",a[i]);
    inorder(a,n,2*i+2);
}`,`#include <stdio.h>
// Adjacency matrix, vertices 0..9
void bfs(int g[10][10]) {
    int q[10]={0}, seen[10]={1};
    int head=0, tail=1;
    while (head<tail) {
        int u=q[head++];
        printf("%d ",u);
        for (int v=0; v<10; ++v)
            if (g[u][v] && !seen[v]) {
                seen[v]=1;
                q[tail++]=v;
            }
    }
}`,`// Initialize empty slots to -1. Use m=7.
int insertKey(int a[], int m, int key) {
    int i=key%m;
    for (int j=0; j<m; ++j) {
        if (a[i]==-1) {
            a[i]=key;
            return i;
        }
        i=(i+1)%m;
    }
    return -1;
}`,`// Up to 12 operations
int q[12], head=0, tail=0;
void enqueue(int x) {
    if (tail<12) q[tail++]=x;
}
int dequeue(int *out) {
    if (head==tail) return 0;
    *out=q[head++];
    return 1;
}`,`int countOps(int n) {
    int count=0;
    for (int i=0; i<n; ++i)
        for (int j=0; j<n; ++j)
            ++count;
    return count;
}`,`int maximum(int a[], int n) {
    int best=a[0];
    for (int i=1; i<n; ++i)
        if (a[i]>best) best=a[i];
    return best;
}`]
let db=JSON.parse(localStorage.dsaStudio||'null')||{done:{},notes:{},errors:[],custom:[],inputs:{}},t=0,p=0,k=0,page=0,tab=0,frames=[],timer
const save=()=>localStorage.dsaStudio=JSON.stringify(db),custom=()=>db.custom[p-9],mode=()=>custom()?.mode??p,title=()=>custom()?.name??titles[p],input=()=>db.inputs[p]??samples[mode()]??'',stop=()=>{clearInterval(timer);timer=null}
function trace(m,s){
let f=[],a=[],add=(msg,l=-1,r=-1,x='Current',y='Next')=>f.push({a:[...a],msg,l,r,x,y}),b=s.split(/[,\s]+/).filter(Boolean),n=Number(s)
if(m===9){for(let line of s.split('\n'))if(line.trim())add(line);if(!f.length)throw 'Enter one state per line.';return f}
if(m===4){
if(!b.length||b.some(v=>!/^\d-\d$/.test(v)))throw 'Use edges like 0-1, 1-2 with vertices 0 to 9.'
let g=Array.from({length:10},()=>new Set),q=[0],seen=new Set(q)
for(let e of b){let [u,v]=e.split('-').map(Number);g[u].add(v);g[v].add(u)}
add('Start with 0 in the queue.')
while(q.length){let u=q.shift();a.push(u);for(let v of [...g[u]].sort())if(!seen.has(v)){q.push(v);seen.add(v)}add('Visit '+u+'. Queue: '+(q.join(', ')||'empty'),a.length-1)}return f}
if(!b.length||b.length>12||b.some(v=>!(m===6&&v==='-')&&!/^-?\d{1,4}$/.test(v)))throw 'Use 1–12 integers between −9999 and 9999.'
if(m===1||m===7){if(b.length!==1||!Number.isInteger(n)||n<0||n>12)throw 'Enter one integer from 0 to 12.'
if(m===1){for(let i=n;i>=0;i--){a.push(i);add(i?'Call factorial('+i+').':'Base case: return 1.',a.length-1)}let z=1;for(let i=1;i<=n;i++){a.pop();add(i+' × '+z+' = '+(z*=i),a.length-1)}}
else{add('Start at 0 operations.');for(let i=1;i<=n;i++){a.push(i*n);add('Row '+i+' adds '+n+' operations. Total = '+i*n,a.length-1)}}return f}
if(m===6){add('Start with an empty queue.');for(let v of b){let msg=v==='-'?a.length?'Remove '+a.shift():'Underflow: queue is empty':(a.push(+v),'Append '+v);add(msg,0,a.length-1,'Front','Rear')}return f}
a=b.map(Number)
if(m===5){if(a.length>7||a.some(v=>v<0))throw 'Enter up to seven nonnegative keys.'
let keys=a;a=Array(7).fill('–');add('All slots are empty.');for(let v of keys){let i=v%7;while(a[i]!=='–'){add('Collision at '+i+'. Probe the next slot.',i);i=(i+1)%7}a[i]=v;add('Store '+v+' at index '+i,i)}}
if(m===0){let i=0,j=a.length-1;add('Initialize left = 0 and right = '+j+'.',i,j,'Left','Right');while(i<j){[a[i],a[j]]=[a[j],a[i]];add('Swap values at indices '+i+' and '+j+'.',i,j,'Left','Right');i++;j--;if(i<j)add('Move both pointers inward.',i,j,'Left','Right')}add('Pointers meet or cross. Array reversed.')}
if(m===2){add('Start with the unsorted array.');for(let j=a.length-1;j;j--)for(let i=0;i<j;i++){let swap=a[i]>a[i+1];if(swap)[a[i],a[i+1]]=[a[i+1],a[i]];add(swap?'Swap the pair.':'Already in order.',i,i+1)}add('Sorted in ascending order.')}
if(m===3){let out=[];function visit(i){if(i>=a.length)return;visit(i*2+1);out.push(a[i]);add('Inorder: '+out.join(', '),i);visit(i*2+2)}visit(0)}
if(m===8){let best=0;a.forEach((v,i)=>{if(v>a[best])best=i;add('Maximum so far: '+a[best],i,best,'Scan','Best')})}return f}

