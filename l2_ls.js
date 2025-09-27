function domainName(url) {

  url = url.replace(/^https?:\/\//, '');

  url = url.replace(/^www\./, '');
 
  return url.split('.')[0];
}
function bingo(ticket, win) {
  let miniWins = 0;

  for (let [str, num] of ticket) {
  
    if (str.split('').some(ch => ch.charCodeAt(0) === num)) {
      miniWins++;
    }
  }

  return miniWins >= win ? "Winner!" : "Loser!";
}
function solution(str) {
    if (str.length % 2 !== 0) {
        str += '_'; 
    }

    let res = [];
    for (let i = 0; i < str.length; i += 2) {
        res.push(str[i] + str[i + 1]);
    }

    return res;
}
function expandedForm(num) {
    return String(num)
        .split('')
        .map((digit, i, arr) => digit + '0'.repeat(arr.length - i - 1))
        .filter(part => !/^0+$/.test(part)) 
        

}
function wave(str) {
    let result = [];

    for (let i = 0; i < str.length; i++) {
        if (str[i] === ' ') continue; 
        result.push(
            str.slice(0, i) + str[i].toUpperCase() + str.slice(i + 1)
        );
    }

    return result;
}
function toWeirdCase(str) {
    return str
        .split(' ')
        .map(word =>
            word
                .split('')
                .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
                .join('')
        )
        .join(' ');
}
function primeFactors(n) {
    let factors = {};
    let divisor = 2;

    while (n > 1) {
        while (n % divisor === 0) {
            factors[divisor] = (factors[divisor] || 0) + 1;
            n /= divisor;
        }
        divisor++;
    }

    return Object.keys(factors)
        .map(p => {
            let exp = factors[p];
            return exp === 1 ? `(${p})` : `(${p}**${exp})`;
        })
        .join('');
}
function findMissing(list) {
    let n = list.length + 1;
    let first = list[0];
    let last = list[list.length - 1];

    let d = (last - first) / (n - 1);

    for (let i = 0; i < list.length; i++) {
        let expected = first + i * d;
        if (list[i] !== expected) {
            return expected;
        }
    }
}
function whatCentury(year) {
 
    let y = parseInt(year, 10);

  
    let century = Math.ceil(y / 100);

  
    let suffix = "th";

    if (century % 100 < 11 || century % 100 > 13) {
        if (century % 10 === 1) suffix = "st";
        else if (century % 10 === 2) suffix = "nd";
        else if (century % 10 === 3) suffix = "rd";
    }

    return century + suffix;
}
function ipv4Parser(ip, subnet) {
    const ipOctets = ip.split('.').map(Number);
    const subnetOctets = subnet.split('.').map(Number);

    let networkBlock = [];
    let hostId = [];

    for (let i = 0; i < 4; i++) {
      
        networkBlock.push(ipOctets[i] & subnetOctets[i]);
       
        hostId.push(ipOctets[i] - (ipOctets[i] & subnetOctets[i]));
    }

    return [networkBlock.join('.'), hostId.join('.')];
}
function hasTwoCubeSums(n) {
    let solutions = [];
    let limit = Math.cbrt(n);

    for (let a = 1; a <= limit; a++) {
        for (let b = a + 1; b <= limit; b++) {
            if (a ** 3 + b ** 3 === n) {
                solutions.push([a, b]);
            }
        }
    }


    if (solutions.length < 2) return false;

    
    for (let i = 0; i < solutions.length; i++) {
        for (let j = i + 1; j < solutions.length; j++) {
            let set = new Set([...solutions[i], ...solutions[j]]);
            if (set.size === 4) return true; 
        }
    }

    return false;
}

console.log(hasTwoCubeSums(1729));
console.log(hasTwoCubeSums(42));   