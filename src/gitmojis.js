const axios = require('axios')
module.exports = async () => axios.get('https://raw.githubusercontent.com/carloscuesta/gitmoji/refs/heads/master/packages/gitmojis/src/gitmojis.json')
.then(({ data }) => data)
