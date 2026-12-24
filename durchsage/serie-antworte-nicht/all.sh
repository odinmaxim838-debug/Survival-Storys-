cd $(dirname "$0"); for n in "$@"; do node render.js $n > out/r$n.log 2>&1; echo "done $n $?" >> out/progress.txt; done
