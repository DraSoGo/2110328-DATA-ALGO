#ifndef __STUDENT_H__
#define __STUDENT_H__

#include <algorithm>
#include <vector>
#include "vector.h"
using namespace std;

template <typename T>
void CP::vector<T>::separate(const T& filler) {
  vector <size_t> V;
  for (size_t i = 0; i < mSize-1; i++)
  {
    if (mData[i] == mData[i+1])
    {
      V.push_back(i+1);
      // cout << ">>" << i+1 << " ";
    }
  }
  ensureCapacity(mSize+V.size());
  T *arr = new T[mSize+V.size()]();
  size_t c = 0;
  for (size_t i = 0; i < V.size(); i++)
  {
    arr[V[i]+c] = filler;
    c++;
  }
  size_t k = 0;
  for (size_t i = 0; i < mSize+V.size(); i++)
  {
    if (arr[i] == NULL)
    {
      arr[i] = mData[k];
      k++;
    }
  }
  for (size_t i = 0; i < mSize+V.size(); i++)
  {
    mData[i] = arr[i];
  }
  delete [] arr;
  mSize += V.size();
}

#endif
