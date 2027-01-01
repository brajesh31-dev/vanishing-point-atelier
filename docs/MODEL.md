# Projection contract

project(x,z,{vx,h,f}) maps to [vx+f*x/z,h+2*f/z]. layout(settings) validates finite discrete settings vx200/240/280,h55/70/85,f120/150/180,depth6/8/10. Rows z2…depth and x−2…2. Quads ordered far first, adjacent row corners; near width=2f, far width=4f/depth. depth−1 vertex rows and 4(depth−2) tiles. Numeric attributes unrounded, receipt rounded. No physical scale or camera model.
