const axios = require('axios');
const niceList = require('../utils/niceList.json');
const MerkleTree = require('../utils/MerkleTree');

const serverUrl = 'http://localhost:1225';

async function main() {
  // 🧠 Pick a name that exists in the niceList
  const name = 'Anna Stehr';

  // 🌳 Build Merkle Tree from the nice list
  const merkleTree = new MerkleTree(niceList);

  // 🔍 Find the index of your name
  const index = niceList.findIndex(n => n === name);

  // 🧾 Get the proof for that index
  const proof = merkleTree.getProof(index);

  // 🚀 Send proof and name to the server
  const { data: gift } = await axios.post(`${serverUrl}/gift`, {
    name,
    proof,
  });

  console.log({ gift });
}

main();
