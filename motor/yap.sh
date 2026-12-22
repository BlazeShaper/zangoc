#!/bin/bash
cd "$(dirname "$0")"; mkdir -p obj
for f in demirhane.cpp m_*.cpp; do o=obj/${f%.cpp}.o; if [ $f -nt $o ] || [ forge.hpp -nt $o ]; then g++ -std=c++17 -O3 -march=native -ffast-math -c $f -o $o || exit 1; fi; done
g++ obj/*.o -lpthread -o demirhane
