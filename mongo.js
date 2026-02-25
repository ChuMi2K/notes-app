const dns = require('node:dns/promises');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://fullstack_db_user:${password}@cluster0.jw3ene3.mongodb.net/noteApp?appName=Cluster0`

mongoose.set('strictQuery',false)

mongoose.connect(url, { family: 4 })

const noteSchema = new mongoose.Schema({
  content: String,
  important: Boolean,
})

const Note = mongoose.model('Note', noteSchema)

// const note = new Note({
//   content: 'CSS is easy',
//   important: true,
// })

// note.save().then(result => {
//   console.log('note saved! ', result)
//   mongoose.connection.close()
// })

Note.find({important: false}).then(result => {
  result.forEach(note => {
    console.log(note)
  })
  mongoose.connection.close()
})