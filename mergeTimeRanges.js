function validateAndNormalizeRanges(ranges){
    if(!Array.isArray(ranges)){
        throw new TypeError("Ranges must be array of [start,end] pairs");
    }

    return ranges
        .filter(r => Array.isArray(r) && r.length===2 && Number.isFinite(r[0]) && Number.isFinite(r[1]))
        .map(([s,e])=>{
            if(s<=e) return [s,e];
            return [e,s];
        });
}

function sortRanges(ranges){
    return [...ranges].sort((a,b) => a[0] - b[0]);
}

function mergeSortedRanges(sortedRanges,threshold){
    if(sortedRanges.length === 0) return [];

    const mergedArray = [[sortedRanges[0][0], sortedRanges[0][1]]];

    for(let i=0; i<sortedRanges.length; i++){
        const [currStart, currEnd] = sortedRanges[i];
        const last = mergedArray[mergedArray.length-1];
        const lastStart = last[0];
        const lastEnd = last[1];

        const gap = currStart - lastEnd;

        if(gap <= threshold){
            last[1] = Math.max(lastEnd,currEnd);
        }
        else{
            mergedArray.push([currStart, currEnd]);
        }
    }

    return mergedArray;
}


const mergetimeranges = (ranges, threshold)=>{
    if(typeof threshold !== 'number' || Number.isNaN(threshold) || threshold<0){
        throw new TypeError("Threshold must be a positive number");
    }

    const validArray = validateAndNormalizeRanges(ranges);
    if(validArray.length===0) return [];

    const sortedArray = sortRanges(validArray);
    return mergeSortedRanges(sortedArray, threshold);
}

module.exports = { mergetimeranges };  