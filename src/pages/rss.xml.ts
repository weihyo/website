import rss from '@astrojs/rss';
import {posts} from '../posts';
export async function GET({site}){
 return rss({site,title:'weihyo.dev',description:'湖畔手记',items:(await posts()).map(({id,data})=>({title:data.title,pubDate:data.date,link:'/blog/'+id+'/'}))});
}
