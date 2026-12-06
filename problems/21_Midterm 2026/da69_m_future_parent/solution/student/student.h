#ifndef __STUDENT_H_
#define __STUDENT_H_

#include "map_bst.h"

template <typename KeyT, typename MappedT, typename CompareT>
typename CP::map_bst<KeyT, MappedT, CompareT>::iterator 
CP::map_bst<KeyT, MappedT, CompareT>::future_parent(const KeyT &key) {
  node *parent;
  node *ptr = mRoot;
  while (ptr != NULL) {
    int cmp = compare(key, ptr->data.first);
    if (cmp == 0)
      return NULL;
    parent = ptr;
    ptr = cmp < 0 ? ptr->left : ptr->right;
  }
  return parent;
}

#endif
