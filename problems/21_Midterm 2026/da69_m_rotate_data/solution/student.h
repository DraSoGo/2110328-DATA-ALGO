#ifndef __STUDENT_H_
#define __STUDENT_H_

#include <vector>
#include <stack>
#include <queue>
using namespace std;

void rotate_1(vector<queue<int>> &a, long long k){
    for(auto &x:a)
    {
        long long r = k;
        long long sz = x.size();
        if (sz == 0)
        {
            continue;
        }
        if (r >= sz)
        {
            r = r % sz;
        }
        while (r--)
        {
            int tmp = x.front();
            x.push(tmp);
            x.pop();
        }
        
    }
    return;
}

void rotate_2(vector<stack<int>> &a, long long k){
    long long rv = k;
    long long sz = a.size();
    if (sz == 0)
    {
        return;
    }
    rv %= sz;
    // cout << rv << "\n";
    deque <stack<int>> DQ;
    while(!a.empty())
    {
        DQ.push_front(a.back());
        a.pop_back();
    }
    while (rv--)
    {
        DQ.push_back(DQ.front());
        DQ.pop_front();
    }
    while (!DQ.empty())
    {
        a.push_back(DQ.front());
        DQ.pop_front();
    }
    for(auto &x:a)
    {
        long long r = k;
        if (x.size() == 0)
        {
            continue;
        }
        r %= x.size();
        long long l = r;
        stack <int> Q;
        stack <int> C;
        while (r--)
        {
            Q.push(x.top());
            x.pop();
        }
        while (!Q.empty())
        {
            C.push(Q.top());
            Q.pop();
        }
        while (!x.empty())
        {
            Q.push(x.top());
            x.pop();
        }
        while (!Q.empty())
        {
            C.push(Q.top());
            Q.pop();
        }
        x = C;
    }
}

#endif