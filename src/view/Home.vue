<script>
    export default{
        data(){
            return{
                
            }
        },
        methods:{},

        computed:{}
    };
</script>

<template>
  <div class="home">

    <div id="intro">
        <p>Bienvenue sur Pizza Deluxe</p>
        <p>Offre du jour <br>Promotion sur Pizza Royale</p>
    </div>

    <h1>Notre Carte</h1>

    <div class="products-container">
        <product />
    </div>
  </div>
</template>

<style scoped>

    .home{
        text-align: center;
        display: flex;
        flex-direction: column;
        background: rgba(255,255,255,0.8);
        padding: 20px;
        border-radius: 10px;
    }

    #intro p{
        font-size: 50px;
        font-weight: bold;
    }

    .home h1{
        font-size: 50px;
        font-weight: bold;
    }


    #intro{  
        height: 60vh;
        background-image: url('../assets/images/wrap9.jpg');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        display: flex;
        justify-content: center;
        align-items: center;
        color: white;  
    }

  
    .products-container{
        padding: 20px;
        display: flex;
        justify-content: space-around;
        flex-wrap: wrap;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
    }
</style>