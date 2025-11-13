import NewsItem from '../molecules/NewsItem'

export default function NewsItemExample() {
  return (
    <div className="p-4 max-w-2xl">
      <NewsItem 
        title="First time logging in? | First just so pls/updates?"
        content="Upon first login, we will require you to update your profile. Please add your mobile number in format and verify with your mobile number via SMS code for text notifications."
        onReadMore={() => console.log('Read more clicked')}
      />
    </div>
  )
}
