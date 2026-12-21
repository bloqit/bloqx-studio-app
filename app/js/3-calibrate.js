/* Bloq.X Shop View: Camera pose from the four floor points (homography).
   Classic script. Shares top-level names with the other app/js files; load them in number order. */
"use strict";
/* ---------- camera from four floor points ---------- */
function solve8(A,b){var n=8,i,j,k;for(i=0;i<n;i++){var m=i;for(j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[m][i]))m=j;var t=A[i];A[i]=A[m];A[m]=t;t=b[i];b[i]=b[m];b[m]=t;if(Math.abs(A[i][i])<1e-12)return null;
  for(j=i+1;j<n;j++){var f=A[j][i]/A[i][i];for(k=i;k<n;k++)A[j][k]-=f*A[i][k];b[j]-=f*b[i]}}
  var x=[];for(i=n-1;i>=0;i--){var s=b[i];for(j=i+1;j<n;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i]}return x}
function calibrate(){
  var w=P.iw,h=P.ih,W=P.W,D=P.D,wp=[[0,0],[W,0],[W,D],[0,D]],A=[],b=[];
  for(var i=0;i<4;i++){var X=wp[i][0],Z=wp[i][1],u=P.pts[i][0]-w/2,v=P.pts[i][1]-h/2;A.push([X,Z,1,0,0,0,-u*X,-u*Z]);b.push(u);A.push([0,0,0,X,Z,1,-v*X,-v*Z]);b.push(v)}
  var H=solve8(A,b);if(!H)return "The dots cross. Drag them back so 1 and 2 are far, 3 and 4 are near.";
  var h1=[H[0],H[3],H[6]],h2=[H[1],H[4],H[7]],h3=[H[2],H[5],1],m=Math.max(w,h);
  var f2=-(h1[0]*h2[0]+h1[1]*h2[1])/(h1[2]*h2[2]),ok=function(v){return isFinite(v)&&v>0&&Math.sqrt(v)>.3*m&&Math.sqrt(v)<8*m};
  if(!ok(f2))f2=(h2[0]*h2[0]+h2[1]*h2[1]-h1[0]*h1[0]-h1[1]*h1[1])/(h1[2]*h1[2]-h2[2]*h2[2]);
  var f=ok(f2)?Math.sqrt(f2):.8*m;
  var V=THREE.Vector3,k=function(a){return new V(a[0]/f,a[1]/f,a[2])},rX=k(h1),rZ=k(h2),t=k(h3),lam=2/(rX.length()+rZ.length());
  rX.multiplyScalar(lam);rZ.multiplyScalar(lam);t.multiplyScalar(lam);
  if(t.z<0){rX.negate();rZ.negate();t.negate()}
  rX.normalize();rZ.addScaledVector(rX,-rZ.dot(rX)).normalize();var rY=new V().crossVectors(rZ,rX);
  if(rY.y>0)return "Start with the far-left corner, then go clockwise.";
  /* three camera: x right, y up, z back */
  var R=new THREE.Matrix4().set(rX.x,rY.x,rZ.x,t.x, -rX.y,-rY.y,-rZ.y,-t.y, -rX.z,-rY.z,-rZ.z,-t.z, 0,0,0,1);
  cam.fov=2*Math.atan(h/2/f)*180/Math.PI;cam.aspect=w/h;cam.near=.05;cam.far=200;cam.updateProjectionMatrix();
  cam.matrixAutoUpdate=false;cam.matrix.copy(R).invert();cam.updateMatrixWorld(true);
  var pos=new V().setFromMatrixPosition(cam.matrix);
  if(pos.y<.2||pos.y>12)return "That does not look like a floor. Drag the dots to the floor corners: 1 and 2 far, 3 and 4 near. Then check the sizes.";
  camOK=true;photoAvg();sun.position.set(pos.x*.4+P.W*.3,6,pos.z*.6+P.D*.5);sun.target.position.set(P.W/2,0,P.D/2);
  return null;
}
