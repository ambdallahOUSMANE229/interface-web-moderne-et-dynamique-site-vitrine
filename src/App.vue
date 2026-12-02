
<script>
import Home from './view/Home.vue'

  export default{
    components:{
      Home
    },

    data(){
      return{}
    },

    methods:{},
    computed:{}
  }
</script>

<template> 
<div id="app">
  <nav id="header">
    <router-link :to="{name:'Home'}">HOME</router-link>
    <router-link :to="{name:'contact'}">CONTACT</router-link>
  </nav>

  <router-view></router-view>
  
</div>  
</template>

<style scoped>

  #app{
    min-height: 100vh;
    background-image: url('../src/assets/images/wrap6.jpg');
    background-size: cover;
    overflow: hidden;
    background-position: center;
    background-repeat: no-repeat;
  }

  #header{
    font-size: 20px;
  }

  nav{
    display: flex;
    gap: 15px;
    justify-content: center;
  }

  a{
    color: red;
    text-decoration: none;
  }

  #header{
    position: relative;
    z-index: 10;
  }

  .hero{
    pointer-events: none;
  }
</style>
