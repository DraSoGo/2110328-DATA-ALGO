namespace bs_ns
{
//@B dc_bs
const int sz = 1e5+10;
int n,x,A[sz];
int bs()
{
  int l = 0,r = n-1,ans = -1;
  while (l <= r)
  {
    int m = (l+r)/2;
    if (A[m] <= x)
    {
      ans = m;
      l = m+1;
    }
    else
    {
      r = m-1;
    }
  }
  return ans;
}
//@E
}
namespace dc
{
int bs(vector <int> &A,int x)
{
  bs_ns::n = A.size(); bs_ns::x = x;
  for (int i = 0; i < (int)A.size(); i++) bs_ns::A[i] = A[i];
  return bs_ns::bs();
}
//@B dc_msort
long long co;
void merge(vector <int> &V,int start,int mid,
           int stop,vector <int> &tmp)
{
  int bi = start;
  int ci = mid+1;
  for (int i = start; i <= stop; i++)
  {
    if (bi > mid)
    {
      tmp[i] = V[ci++];
      continue;
    }
    if (ci > stop)
    {
      tmp[i] = V[bi++];
      continue;
    }
    if (V[bi] <= V[ci])
    {
      tmp[i] = V[bi++];
    }
    else
    {
      tmp[i] = V[ci++];
      co += mid-bi+1;
    }
  }
  for (int i = start; i <= stop; i++)
  {
    V[i] = tmp[i];
  }
}
void msort(vector <int> &V,int start,
           int stop,vector <int> &tmp)
{
  if (start < stop)
  {
    int mid = (start+stop)/2;
    msort(V,start,mid,tmp);
    msort(V,mid+1,stop,tmp);
    merge(V,start,mid,stop,tmp);
  }
}
//@E
//@B dc_pw
long long pw(long long a,long long b,
             long long m)
{
  if (b == 0)
  {
    return 1%m;
  }
  long long h = pw(a,b/2,m);
  h = h*h%m;
  if (b%2 == 1)
  {
    h = h*(a%m)%m;
  }
  return h;
}
//@E
//@B dc_mat
long long md;
struct MT
{
  long long a,b,c,d;
  MT operator * (const MT&x)const
  {
    return {(a*x.a+b*x.c)%md,
            (a*x.b+b*x.d)%md,
            (c*x.a+d*x.c)%md,
            (c*x.b+d*x.d)%md};
  }
};
MT mpw(MT A,long long n)
{
  if (n == 0)
  {
    return {1%md,0,0,1%md};
  }
  MT h = mpw(A,n/2);
  h = h*h;
  if (n%2 == 1)
  {
    h = h*A;
  }
  return h;
}
//@E
}
