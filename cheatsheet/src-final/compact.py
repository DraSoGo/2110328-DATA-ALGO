#!/usr/bin/env python3
# Squeezes the Allman-style snippets into fewer lines without changing a token:
# only line breaks and indentation move, so the compacted code is the tested code.
import re

def indent(l):
    return len(l) - len(l.lstrip())

def simple(l):
    s = l.strip()
    return s.endswith(';') and '{' not in s and '}' not in s and not re.match(r'(for|if|while|else|struct)\b', s)

def compact(lines, W):
    L = [l.rstrip() for l in lines if l.strip()]
    # 1) re-join statements that were split only to fit a narrow column
    out = []
    for l in L:
        if out and out[-1].rstrip().endswith(',') and not out[-1].strip().startswith('//'):
            cand = out[-1].rstrip() + l.strip()
            if len(cand) <= W - 2:
                out[-1] = cand
                continue
        out.append(l)
    L = out
    # 2) opening brace goes up to the header line
    out = []
    for l in L:
        if l.strip() == '{' and out:
            out[-1] += ' {'
        else:
            out.append(l)
    L = out
    # 3) pack consecutive simple statements of the same depth onto one line
    out = []
    for l in L:
        if out and simple(l) and simple(out[-1]) and indent(l) == indent(out[-1]):
            cand = out[-1] + ' ' + l.strip()
            if len(cand) <= W:
                out[-1] = cand
                continue
        out.append(l)
    L = out
    # 4) one-line bodies: `head {` + body + `}`  ->  `head { body }`
    changed = True
    while changed:
        changed = False
        for i in range(len(L) - 2):
            if L[i].endswith(' {') and L[i + 2].strip() in ('}', '};') and indent(L[i + 2]) == indent(L[i]) \
                    and indent(L[i + 1]) > indent(L[i]):
                cand = L[i] + ' ' + L[i + 1].strip() + ' ' + L[i + 2].strip()
                if len(cand) <= W:
                    L[i:i + 3] = [cand]
                    changed = True
                    break
    # 5) `} else` on one line
    out = []
    for l in L:
        if out and re.match(r'else\b', l.strip()) and out[-1].rstrip().endswith('}') and indent(out[-1]) == indent(l):
            cand = out[-1] + ' ' + l.strip()
            if len(cand) <= W:
                out[-1] = cand
                continue
        out.append(l)
    L = out
    # 6) step 4 again (else-chains may now fit), then pull lone closing braces up
    changed = True
    while changed:
        changed = False
        for i in range(len(L) - 2):
            if L[i].endswith(' {') and L[i + 2].strip() == '}' and indent(L[i + 2]) == indent(L[i]) \
                    and indent(L[i + 1]) > indent(L[i]) and '} else' not in L[i]:
                cand = L[i] + ' ' + L[i + 1].strip() + ' }'
                if len(cand) <= W:
                    L[i:i + 3] = [cand]
                    changed = True
                    break
    out = []
    for l in L:
        if l.strip() == '}' and out and len(out[-1]) + 2 <= W:
            out[-1] += ' }'
        else:
            out.append(l)
    return out
